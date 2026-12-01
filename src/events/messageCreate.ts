import { Events, Message } from "discord.js";
import "dotenv/config";
import { WHITELIST } from "../lib/env";

export const name = Events.MessageCreate;
export const on = true;
export async function execute(message: Message) {
  if (message.author.bot) return;

  if (message.content.trim() === `<@${process.env.CLIENT_ID}>`) {
    if (!WHITELIST.has(message.guildId || "x")) {
      await message.reply("hi\n-# note: this server is not whitelisted!\n-# contact hikari (@sakurahikxri) for more info.");
      return;
    }

    await message.reply("hi");
    return;
  }
}
