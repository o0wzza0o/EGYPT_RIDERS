const { Client, GatewayIntentBits, ActionRowBuilder, ButtonBuilder, EmbedBuilder, ButtonStyle } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const CHANNEL_ID = '1449749479078232078'; // معرف الروم

client.login(process.env.DISCORD_BOT_TOKEN);

// وظيفة إرسال التطبيق
const sendApplication = async (req, res) => {
  const { name, age, experiences, discordUserId, discordUsername, discordEmail, provide, avatar } = req.body; // تعديل هنا لاستقبال الصورة المصغرة

  const channel = client.channels.cache.get(CHANNEL_ID);
  if (!channel) {
    return res.status(500).send('Channel not found.');
  }

  // إنشاء Embed
  const safeValue = (val) => (val && typeof val === 'string' && val.trim().length > 0) ? val : 'N/A';

  const embed = new EmbedBuilder()
    .setTitle('New Application Submission')
    .setThumbnail(avatar || null) // إضافة صورة مصغرة
    .addFields(
      { name: 'Name', value: safeValue(name), inline: true },
      { name: 'Age', value: safeValue(age), inline: true },
      { name: 'Experiences', value: safeValue(experiences) },
      { name: 'Discord User ID', value: safeValue(discordUserId) },
      { name: 'Discord Username', value: safeValue(discordUsername) },
      { name: 'Discord Email', value: safeValue(discordEmail) },
      { name: 'Provide To Server', value: safeValue(provide) }
    )
    .setColor('#00FF00') // يمكنك تغيير اللون حسب الرغبة
    .setTimestamp();

  // إنشاء الأزرار
  const row = new ActionRowBuilder()
    .addComponents(
      new ButtonBuilder()
        .setCustomId('button1')
        .setLabel('Button 1')
        .setStyle(ButtonStyle.Primary),
      new ButtonBuilder()
        .setCustomId('button2')
        .setLabel('Button 2')
        .setStyle(ButtonStyle.Secondary),
      new ButtonBuilder()
        .setCustomId('button3')
        .setLabel('Button 3')
        .setStyle(ButtonStyle.Success)
    );

  // إرسال الرسالة إلى القناة
  try {
    await channel.send({ embeds: [embed], components: [row] });
    res.send('Application submitted successfully!');
  } catch (error) {
    console.error('Error sending application:', error);
    res.status(500).send('Error sending application.');
  }
};
console.log('Bot is running...');
module.exports = { client, sendApplication };