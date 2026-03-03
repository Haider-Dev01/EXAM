/**
 * 🧪 Étape 3 — Jobs CRUD — Test Script
 * Test tous les endpoints de gestion des offres
 */

require('dotenv').config();
const axios = require('axios');

const API_BASE = 'http://localhost:5000/api';
let testResults = {
    passed: 0,
    failed: 0,
    tests: [],
    testToken: '',
    testJobId: null
};

async function test(name, fn) {
    try {
        await fn();
        testResults.tests.push({ name, status: '✅ PASS' });
        testResults.passed++;
    } catch (err) {
        testResults.tests.push({ name, status: `❌ FAIL: ${err.message}` });
        testResults.failed++;
    }
}

async function runTests() {
    console.log('\n╔════════════════════════════════════════════════════════════╗');
    console.log('║        🧪 ÉTAPE 3 — JOBS CRUD — TEST SUITE             ║');
    console.log('╚════════════════════════════════════════════════════════════╝\n');

    // Get auth token
    await test('Authentication — Get JWT token', async () => {
        const res = await axios.post(`${API_BASE}/auth/login`, {
            email: 'admin@techcorp.com',
            password: 'Admin123!'
        });
        if (!res.data.data.token) throw new Error('No token returned');
        testResults.testToken = res.data.data.token;
    });

    // Test 1: GET /jobs (public)
    await test('GET /jobs — List all open jobs (public)', async () => {
        const res = await axios.get(`${API_BASE}/jobs`);
        if (!res.data.success) throw new Error('Response not successful');
        if (!Array.isArray(res.data.data)) throw new Error('Data is not an array');
    });

    // Test 2: POST /jobs (create) — protected
    let createdJobId = null;
    await test('POST /jobs — Create new job (protected)', async () => {
        const res = await axios.post(
            `${API_BASE}/jobs`,
            {
                title: 'Test Developer Position',
                description: 'Nous recherchons un développeur pour un projet test avec une description suffisamment détaillée.',
                requirements: 'Node.js, React, MongoDB, Git, JavaScript',
                location: 'Tunis',
                contract_type: 'CDI'
            },
            {
                headers: { Authorization: `Bearer ${testResults.testToken}` }
            }
        );
        if (!res.data.success) throw new Error('Creation failed');
        if (!res.data.data.id) throw new Error('No ID returned');
        createdJobId = res.data.data.id;
        testResults.testJobId = createdJobId;
    });

    // Test 3: GET /jobs/:id (public)
    await test('GET /jobs/:id — Get job detail (public)', async () => {
        if (!createdJobId) throw new Error('No job to fetch');
        const res = await axios.get(`${API_BASE}/jobs/${createdJobId}`);
        if (!res.data.success) throw new Error('Fetch failed');
        if (res.data.data.id !== createdJobId) throw new Error('Wrong job returned');
    });

    // Test 4: POST /jobs without auth (should fail)
    await test('POST /jobs — Requires authentication', async () => {
        try {
            await axios.post(`${API_BASE}/jobs`, {
                title: 'Unauthorized Job',
                description: 'This should fail because no token provided for testing purposes.',
                requirements: 'Test'
            });
            throw new Error('Should have been rejected');
        } catch (err) {
            if (err.response?.status !== 401) throw new Error('Wrong status');
        }
    });

    // Test 5: PUT /jobs/:id (update) — protected
    await test('PUT /jobs/:id — Update job (protected)', async () => {
        if (!createdJobId) throw new Error('No job to update');
        const res = await axios.put(
            `${API_BASE}/jobs/${createdJobId}`,
            {
                title: 'Updated Test Developer Position',
                description: 'Nous recherchons un développeur pour un projet test avec une description mise à jour et suffisamment complète.',
                location: 'Sfax'
            },
            {
                headers: { Authorization: `Bearer ${testResults.testToken}` }
            }
        );
        if (!res.data.success) throw new Error('Update failed');
        if (res.data.data.title !== 'Updated Test Developer Position') throw new Error('Title not updated');
    });

    // Test 6: PUT /jobs/:id with invalid ID
    await test('PUT /jobs/:id — Invalid ID validation', async () => {
        try {
            await axios.put(
                `${API_BASE}/jobs/999999`,
                { title: 'New Title' },
                {
                    headers: { Authorization: `Bearer ${testResults.testToken}` }
                }
            );
            throw new Error('Should have returned 404');
        } catch (err) {
            if (err.response?.status !== 404) throw new Error('Wrong status');
        }
    });

    // Test 7: POST /jobs with invalid data
    await test('POST /jobs — Validation checks', async () => {
        try {
            await axios.post(
                `${API_BASE}/jobs`,
                {
                    title: 'Short', // Too short
                    description: 'D', // Too short
                    requirements: ''
                },
                {
                    headers: { Authorization: `Bearer ${testResults.testToken}` }
                }
            );
            throw new Error('Should have failed validation');
        } catch (err) {
            if (err.response?.status !== 400) throw new Error('Wrong status');
        }
    });

    // Test 8: GET /jobs with multiple items
    await test('GET /jobs — Returns all open jobs', async () => {
        const res = await axios.get(`${API_BASE}/jobs`);
        if (!res.data.success) throw new Error('Not successful');
        if (res.data.data.length === 0) throw new Error('Should have at least test job');
    });

    // Test 9: DELETE /jobs/:id (protected)
    await test('DELETE /jobs/:id — Delete job (protected)', async () => {
        if (!createdJobId) throw new Error('No job to delete');
        const res = await axios.delete(
            `${API_BASE}/jobs/${createdJobId}`,
            {
                headers: { Authorization: `Bearer ${testResults.testToken}` }
            }
        );
        if (!res.data.success) throw new Error('Delete failed');
    });

    // Test 10: DELETE /jobs/:id should return 404
    await test('DELETE /jobs/:id — Job not found', async () => {
        if (!createdJobId) throw new Error('No job ID');
        try {
            await axios.delete(
                `${API_BASE}/jobs/${createdJobId}`,
                {
                    headers: { Authorization: `Bearer ${testResults.testToken}` }
                }
            );
            throw new Error('Should have returned 404');
        } catch (err) {
            if (err.response?.status !== 404) throw new Error('Wrong status');
        }
    });

    // Print results
    console.log('┌────────────────────────────────────────────────────────────┐');
    console.log('│                      📋 TEST RESULTS                        │');
    console.log('├────────────────────────────────────────────────────────────┤');
    
    testResults.tests.forEach((t, i) => {
        console.log(`│ ${(i + 1).toString().padEnd(2)} ${t.name.padEnd(45)} ${t.status.padEnd(8)} │`);
    });
    
    console.log('├────────────────────────────────────────────────────────────┤');
    console.log(`│ ✅ Passed: ${testResults.passed.toString().padEnd(4)}  ❌ Failed: ${testResults.failed.toString().padEnd(4)}  Total: ${testResults.tests.length}              │`);
    console.log('└────────────────────────────────────────────────────────────┘\n');

    if (testResults.failed === 0) {
        console.log('🎉 ALL TESTS PASSED! Étape 3 — Jobs CRUD is READY!\n');
    } else {
        console.log(`⚠️  ${testResults.failed} test(s) failed. Review above.\n`);
    }

    process.exit(testResults.failed > 0 ? 1 : 0);
}

runTests().catch(err => {
    console.error('❌ Test suite error:', err);
    process.exit(1);
});
