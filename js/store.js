/**
 * FUTURE-X Store - ULTRA STABLE VERSION
 */

class Store {
  constructor() {
    this.key = 'future_x_data';
    this.data = this.load();
    this.subscribers = [];
  }

  load() {
    try {
      const saved = localStorage.getItem(this.key);
      const defaults = {
        user: { name: 'Student' },
        subjects: [],
        skills: []
      };
      if (!saved) return defaults;
      const parsed = JSON.parse(saved);
      
      // Ensure subjects and tests have IDs
      if (!parsed.subjects) parsed.subjects = [];
      parsed.subjects.forEach(s => {
        if (!s.id) s.id = Date.now() + Math.random().toString();
        if (!s.tests) s.tests = [];
        s.tests.forEach(t => {
          if (!t.id) t.id = Date.now() + Math.random().toString();
        });
      });
      return parsed;
    } catch (e) {
      return { user: { name: 'Student' }, subjects: [], skills: [] };
    }
  }

  save() {
    try {
      const json = JSON.stringify(this.data);
      localStorage.setItem(this.key, json);
      this.notify();
    } catch (e) {
      alert("Storage Error: " + e.message);
    }
  }

  notify() {
    this.subscribers.forEach(cb => cb(this.data));
  }

  subscribe(cb) {
    this.subscribers.push(cb);
    cb(this.data);
  }

  // MARK ACTIONS
  addSubject(name) {
    const s = { id: 's_' + Date.now(), name: name, tests: [] };
    this.data.subjects.push(s);
    this.save();
  }

  deleteSubject(sid) {
    console.log("DELETING SUBJECT:", sid);
    this.data.subjects = this.data.subjects.filter(s => String(s.id) !== String(sid));
    this.save();
  }

  addTest(sid, test) {
    const sub = this.data.subjects.find(s => String(s.id) === String(sid));
    if (sub) {
      const t = { 
        id: 't_' + Date.now(), 
        name: test.name, 
        marks: Number(test.marks), 
        maxMarks: Number(test.maxMarks),
        date: new Date().toISOString()
      };
      sub.tests.push(t);
      this.save();
    }
  }

  deleteTest(sid, tid) {
    console.log("DELETING TEST:", tid, "FROM:", sid);
    const sub = this.data.subjects.find(s => String(s.id) === String(sid));
    if (sub) {
      const oldLen = sub.tests.length;
      sub.tests = sub.tests.filter(t => String(t.id) !== String(tid));
      console.log("OLD LEN:", oldLen, "NEW LEN:", sub.tests.length);
      this.save();
    } else {
      console.error("SUBJECT NOT FOUND:", sid);
    }
  }

  updateTest(sid, tid, data) {
    const sub = this.data.subjects.find(s => String(s.id) === String(sid));
    if (sub) {
      const t = sub.tests.find(test => String(test.id) === String(tid));
      if (t) {
        Object.assign(t, data);
        t.marks = Number(t.marks);
        t.maxMarks = Number(t.maxMarks);
        this.save();
      }
    }
  }
}

window.store = new Store();
