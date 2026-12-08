process.env.NODE_ENV = 'test';

const test = require('node:test');
const assert = require('node:assert/strict');
const institutionService = require('../src/modules/institutions/institution.service');

function makeFakeDb() {
  const rows = [];
  return {
    rows,
    async query(sql, params = []) {
      const trimmed = String(sql || '').trim();
      if (trimmed.startsWith('INSERT INTO learn_institutions')) {
        const record = {
          id: params[0],
          name: params[1],
          city: params[2],
          code: params[3],
          active: params[4],
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
        rows.push(record);
        return { rows: [record] };
      }
      if (trimmed.startsWith('UPDATE learn_institutions')) {
        const id = params[params.length - 1];
        const target = rows.find((r) => r.id === id);
        if (!target) return { rows: [] };
        if (trimmed.includes('active =')) target.active = params[0];
        return { rows: [target] };
      }
      if (trimmed.startsWith('DELETE FROM learn_institutions')) {
        const idx = rows.findIndex((r) => r.id === params[0]);
        if (idx === -1) return { rows: [] };
        const [removed] = rows.splice(idx, 1);
        return { rows: [removed] };
      }
      if (trimmed.includes('WHERE active = TRUE')) {
        return { rows: rows.filter((r) => r.active) };
      }
      if (trimmed.includes('FROM learn_institutions')) {
        return { rows };
      }
      throw new Error(`Unexpected SQL: ${sql}`);
    }
  };
}

test('institutionService creates, lists active with cache invalidation, toggles, and deletes', async () => {
  institutionService.invalidatePublicCache();
  const db = makeFakeDb();

  const created = await institutionService.createInstitution(db, {
    name: 'CVR College of Engineering',
    city: 'Hyderabad',
    code: 'CVR01'
  });
  assert.equal(created.name, 'CVR College of Engineering');
  assert.equal(created.active, true);

  const pub1 = await institutionService.listPublicInstitutions(db);
  assert.equal(pub1.length, 1);

  await institutionService.updateInstitution(db, created.id, { active: false });
  const pub2 = await institutionService.listPublicInstitutions(db);
  assert.equal(pub2.length, 0);

  const deleted = await institutionService.deleteInstitution(db, created.id);
  assert.equal(deleted.id, created.id);
  assert.equal(db.rows.length, 0);
});
