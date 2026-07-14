const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const { getIsConnected, getIsSupabaseConnected, getSupabaseClient } = require('../config/db');

// Ensure data folder exists
const dataDir = path.join(__dirname, '../data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

class MockQuery {
  constructor(data) {
    this.data = data || [];
  }

  sort(sortObj) {
    if (!sortObj) return this;
    const key = Object.keys(sortObj)[0];
    const order = sortObj[key]; // 1 or -1 or 'desc'/'asc'
    this.data.sort((a, b) => {
      const valA = a[key];
      const valB = b[key];
      if (valA === undefined) return 1;
      if (valB === undefined) return -1;
      
      let comparison = 0;
      if (typeof valA === 'string') {
        comparison = valA.localeCompare(valB);
      } else {
        comparison = valA - valB;
      }
      return order === -1 || order === 'desc' ? -comparison : comparison;
    });
    return this;
  }

  limit(num) {
    this.data = this.data.slice(0, num);
    return this;
  }

  select(selectStr) {
    // Simply return query, mock select
    return this;
  }

  populate(field) {
    // Basic mock populate
    this.data = this.data.map(item => {
      // If menu item order populate
      if (field === 'items.menuItem' && Array.isArray(item.items)) {
        const menuItems = JSON.parse(fs.readFileSync(path.join(dataDir, 'db_MenuItem.json'), 'utf8') || '[]');
        item.items = item.items.map(subItem => {
          const found = menuItems.find(m => m._id.toString() === (subItem.menuItem?._id || subItem.menuItem)?.toString());
          if (found) {
            subItem.menuItem = found;
          }
          return subItem;
        });
      }
      return item;
    });
    return this;
  }

  then(onResolve, onReject) {
    return Promise.resolve(this.data).then(onResolve, onReject);
  }

  catch(onReject) {
    return Promise.resolve(this.data).catch(onReject);
  }
}

class MockModel {
  constructor(modelName, initialData = []) {
    this.modelName = modelName;
    this.filePath = path.join(dataDir, `db_${modelName}.json`);
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify(initialData, null, 2), 'utf8');
    }
  }

  _read() {
    try {
      const content = fs.readFileSync(this.filePath, 'utf8');
      return JSON.parse(content || '[]');
    } catch (err) {
      return [];
    }
  }

  _write(data) {
    fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2), 'utf8');
  }

  _matches(item, query) {
    if (!query) return true;
    return Object.keys(query).every(key => {
      const queryVal = query[key];
      const itemVal = item[key];

      if (queryVal && typeof queryVal === 'object' && !Array.isArray(queryVal)) {
        if ('$in' in queryVal) {
          const list = Array.isArray(queryVal.$in) ? queryVal.$in : [];
          return list.map(x => x?.toString()).includes(itemVal?.toString());
        }
        if ('$ne' in queryVal) {
          return itemVal?.toString() !== queryVal.$ne?.toString();
        }
        if ('$nin' in queryVal) {
          const list = Array.isArray(queryVal.$nin) ? queryVal.$nin : [];
          return !list.map(x => x?.toString()).includes(itemVal?.toString());
        }
      }

      if (itemVal && typeof itemVal === 'object' && itemVal._id) {
        return itemVal._id.toString() === queryVal?.toString();
      }
      if (Array.isArray(itemVal) && !Array.isArray(queryVal)) {
        return itemVal.map(x => x?.toString()).includes(queryVal?.toString());
      }
      return itemVal?.toString() === queryVal?.toString();
    });
  }

  find(query = {}) {
    const items = this._read();
    const filtered = items.filter(item => this._matches(item, query));
    return new MockQuery(filtered);
  }

  async findOne(query = {}) {
    const items = this._read();
    const found = items.find(item => this._matches(item, query));
    return found || null;
  }

  async findById(id) {
    if (!id) return null;
    const items = this._read();
    const found = items.find(item => item._id?.toString() === id.toString());
    return found || null;
  }

  async create(data) {
    const items = this._read();
    const newItem = {
      _id: Math.random().toString(36).substring(2, 11) + Date.now().toString(36),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...data
    };
    items.push(newItem);
    this._write(items);
    return newItem;
  }

  async findByIdAndUpdate(id, update, options = { new: true }) {
    const items = this._read();
    const index = items.findIndex(item => item._id?.toString() === id?.toString());
    if (index === -1) return null;

    const item = items[index];
    const set = update.$set || update;

    // Apply basic updates
    Object.keys(set).forEach(key => {
      if (!key.startsWith('$')) {
        item[key] = set[key];
      }
    });

    // Handle $push
    if (update.$push) {
      Object.keys(update.$push).forEach(key => {
        if (!Array.isArray(item[key])) item[key] = [];
        item[key].push(update.$push[key]);
      });
    }

    // Handle $pull
    if (update.$pull) {
      Object.keys(update.$pull).forEach(key => {
        if (Array.isArray(item[key])) {
          item[key] = item[key].filter(x => x?.toString() !== update.$pull[key]?.toString());
        }
      });
    }

    item.updatedAt = new Date().toISOString();
    items[index] = item;
    this._write(items);
    return item;
  }

  async findByIdAndDelete(id) {
    const items = this._read();
    const index = items.findIndex(item => item._id?.toString() === id?.toString());
    if (index === -1) return null;

    const deleted = items.splice(index, 1)[0];
    this._write(items);
    return deleted;
  }

  async countDocuments(query = {}) {
    const items = this._read();
    return items.filter(item => this._matches(item, query)).length;
  }

  async deleteMany(query = {}) {
    const items = this._read();
    const remaining = items.filter(item => !this._matches(item, query));
    const deletedCount = items.length - remaining.length;
    this._write(remaining);
    return { deletedCount };
  }
}

// --- SUPABASE PROXY ADAPTER IMPLEMENTATION ---

const mapFromPg = (item) => {
  if (!item) return null;
  const mapped = { ...item };
  if (item.created_at) mapped.createdAt = item.created_at;
  if (item.updated_at) mapped.updatedAt = item.updated_at;
  return mapped;
};

const mapArrayFromPg = (arr) => {
  if (!arr) return [];
  return arr.map(mapFromPg);
};

class SupabaseQuery {
  constructor(promise) {
    this.promise = promise;
    this.modifiers = [];
  }

  sort(sortObj) {
    if (!sortObj) return this;
    const key = Object.keys(sortObj)[0];
    const order = sortObj[key]; // 1 or -1 or 'desc'/'asc'
    this.modifiers.push((query) => {
      const pgKey = key === 'createdAt' ? 'created_at' : key;
      return query.order(pgKey, { ascending: order === 1 || order === 'asc' });
    });
    return this;
  }

  limit(num) {
    this.modifiers.push((query) => query.limit(num));
    return this;
  }

  select(selectStr) {
    return this;
  }

  populate(field) {
    this.modifiers.push(async (data) => {
      if (field === 'items.menuItem' && Array.isArray(data)) {
        const supabase = getSupabaseClient();
        const { data: menuItems } = await supabase.from('MenuItem').select('*');
        if (menuItems) {
          return data.map(item => {
            if (Array.isArray(item.items)) {
              item.items = item.items.map(subItem => {
                const found = menuItems.find(m => m._id === subItem.menuItem);
                if (found) {
                  subItem.menuItem = mapFromPg(found);
                }
                return subItem;
              });
            }
            return item;
          });
        }
      }
      return data;
    });
    return this;
  }

  async then(onResolve, onReject) {
    try {
      let q = this.promise;
      for (const mod of this.modifiers) {
        if (typeof mod === 'function' && mod.length === 1) {
          q = mod(q);
        }
      }
      const { data, error } = await q;
      if (error) throw error;
      
      let result = mapArrayFromPg(data || []);
      
      for (const mod of this.modifiers) {
        if (typeof mod === 'function' && mod.length !== 1) {
          result = await mod(result);
        }
      }
      return onResolve(result);
    } catch (err) {
      if (onReject) return onReject(err);
      throw err;
    }
  }

  async catch(onReject) {
    return this.then(x => x, onReject);
  }
}

class SupabaseModel {
  constructor(modelName, initialData = []) {
    this.tableName = modelName;
  }

  _client() {
    return getSupabaseClient();
  }

  find(query = {}) {
    const sb = this._client();
    let q = sb.from(this.tableName).select('*');
    
    Object.keys(query).forEach(key => {
      const val = query[key];
      if (val !== undefined && val !== null) {
        if (typeof val === 'object' && !Array.isArray(val)) {
          if ('$in' in val) {
            q = q.in(key, val.$in);
          } else if ('$ne' in val) {
            q = q.neq(key, val.$ne);
          }
        } else {
          q = q.eq(key, val);
        }
      }
    });

    return new SupabaseQuery(q);
  }

  async findOne(query = {}) {
    const sb = this._client();
    let q = sb.from(this.tableName).select('*');
    
    Object.keys(query).forEach(key => {
      q = q.eq(key, query[key]);
    });
    
    const { data, error } = await q.limit(1).maybeSingle();
    if (error) throw error;
    return mapFromPg(data);
  }

  async findById(id) {
    if (!id) return null;
    const sb = this._client();
    const { data, error } = await sb.from(this.tableName).select('*').eq('_id', id.toString()).maybeSingle();
    if (error) throw error;
    return mapFromPg(data);
  }

  async create(data) {
    const sb = this._client();
    const newItem = {
      _id: Math.random().toString(36).substring(2, 11) + Date.now().toString(36),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      ...data
    };
    delete newItem.createdAt;
    delete newItem.updatedAt;
    
    const { data: inserted, error } = await sb.from(this.tableName).insert(newItem).select().single();
    if (error) throw error;
    return mapFromPg(inserted);
  }

  async findByIdAndUpdate(id, update, options = { new: true }) {
    if (!id) return null;
    const sb = this._client();
    const set = update.$set || update;
    
    const cleanUpdate = {};
    Object.keys(set).forEach(key => {
      if (!key.startsWith('$') && key !== 'createdAt' && key !== 'updatedAt') {
        cleanUpdate[key] = set[key];
      }
    });
    cleanUpdate.updated_at = new Date().toISOString();

    const { data: updated, error } = await sb.from(this.tableName).update(cleanUpdate).eq('_id', id.toString()).select().single();
    if (error) throw error;
    return mapFromPg(updated);
  }

  async findByIdAndDelete(id) {
    if (!id) return null;
    const sb = this._client();
    const { data: deleted, error } = await sb.from(this.tableName).delete().eq('_id', id.toString()).select().single();
    if (error) throw error;
    return mapFromPg(deleted);
  }

  async countDocuments(query = {}) {
    const sb = this._client();
    let q = sb.from(this.tableName).select('*', { count: 'exact', head: true });
    Object.keys(query).forEach(key => {
      q = q.eq(key, query[key]);
    });
    const { count, error } = await q;
    if (error) throw error;
    return count || 0;
  }

  async deleteMany(query = {}) {
    const sb = this._client();
    let q = sb.from(this.tableName).delete();
    Object.keys(query).forEach(key => {
      q = q.eq(key, query[key]);
    });
    const { data, error } = await q;
    if (error) throw error;
    return { deletedCount: data ? data.length : 0 };
  }
}

const createModel = (modelName, mongooseSchema, initialData = []) => {
  return new Proxy({}, {
    get: (target, prop) => {
      if (getIsSupabaseConnected()) {
        if (!target.supabaseInstance) {
          target.supabaseInstance = new SupabaseModel(modelName, initialData);
        }
        return target.supabaseInstance[prop];
      } else if (getIsConnected()) {
        const MongooseModel = mongoose.models[modelName] || mongoose.model(modelName, mongooseSchema);
        return MongooseModel[prop];
      } else {
        if (!target.mockInstance) {
          target.mockInstance = new MockModel(modelName, initialData);
        }
        return target.mockInstance[prop];
      }
    }
  });
};

module.exports = {
  createModel
};
