import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
app.event('member_joined_channel', async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
        await say(`<@${event.user}> i miss fallen sm`)
    }
});

app.message('vyonnie', async ({ message, say }) => {
    if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
    ) {
        await say(`<@${message.user}> i can say ur name too`)
    }
});

app.command('vyonnie', async ({ message, say }) => {
    if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
    ) {
        await say(`<@${message.user}> i can say ur name too`)
    }
});

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');
})();



