// =============== ติดตั้งก่อนรัน ===============
// npm install axios chalk@4 boxen
// ==============================================

const axios = require("axios");
const chalk = require("chalk");
const boxen = require("boxen"); // ถูกต้องสำหรับ v4

// l
const token = ""; // อย่าใส่ token จริง!

// =============== CONFIG ===============
const statuses = [
  "💻 ศึกษา Node.js",
  "🧠 เขียนโค้ด",
  "😎 ทดลองระบบ",
  "🚀 พร้อมลุย!"
];
const delay = 5000; // เปลี่ยนข้อความทุก 5 วิ
// =====================================

async function setCustomStatus(text) {
  try {
    await axios.patch(
      "https://discord.com/api/v9/users/@me/settings",
      { custom_status: { text } },
      {
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
        },
      }
    );

    const logBox = boxen(
      chalk.redBright.bold(`🍬 เปลี่ยนสถานะเป็น:\n${chalk.whiteBright(text)}`),
      {
        padding: 1,
        margin: 1,
        borderColor: "red",
        borderStyle: "round",
      }
    );
    console.log(logBox);
  } catch (err) {
    const errorBox = boxen(
      chalk.redBright(
        `❌ เกิดข้อผิดพลาด:\n${err.response?.data?.message || err.message}`
      ),
      { padding: 1, margin: 1, borderColor: "red", borderStyle: "bold" }
    );
    console.log(errorBox);
  }
}

// =============================
// LOOP เปลี่ยนสถานะ
// =============================
let i = 0;
console.clear();
console.log(
  boxen(chalk.bold.red("🍥    RUN    🍥"), {
    padding: 1,
    borderStyle: "double",
    borderColor: "red",
  })
);

setInterval(() => {
  setCustomStatus(statuses[i]);
  i = (i + 1) % statuses.length;
}, delay);
