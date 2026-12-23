const assert = require('node:assert/strict');
const { container } = require('codeceptjs');

Feature('Testmail helper');

Scenario('generates an inbox using the configured namespace', async ({ I }) => {
	const inbox = await I.haveInbox();
	assert.match(inbox.email, /^demo\.[a-z0-9]{12}@inbox\.testmail\.app$/);
	assert.equal(String(inbox), inbox.email);
});

Scenario('receives email from the last opened inbox', async ({ I }) => {
	const helper = container.helpers('Testmail');
	const original = helper.client.request;
	const email = { subject: 'Welcome' };
	helper.client.request = async (query) => {
		assert.match(query, /namespace:\s*"demo"/);
		assert.match(query, /tag:\s*"signup"/);
		return { inbox: { result: 'success', emails: [email] } };
	};

	try {
		await I.haveInbox('demo.signup@inbox.testmail.app');
		assert.deepEqual(await I.receiveEmail(), email);
	} finally {
		helper.client.request = original;
	}
});
