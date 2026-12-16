const express = require('express');
const { default: makeWASocket, useMultiFileAuthState } = require('@whiskeysockets/baileys');
const fs = require('fs');
const app = express();
app.get('/pair', async (req, res) => {
  let number = (req.query.number||'').replace(/[^0-9]/g,'');
  if(!number) return res.json({error:'اكتب الرقم'});
  let folder = './sessions/' + number;
  if(!fs.existsSync(folder)) fs.mkdirSync(folder,{recursive:true});
  const { state, saveCreds } = await useMultiFileAuthState(folder);
  const sock = makeWASocket({ auth: state, printQRInTerminal:false });
  sock.ev.on('creds.update', saveCreds);
  setTimeout(async()=>{
    try{ let code = await sock.requestPairingCode(number); res.json({code}); }
    catch(e){ res.json({error:'حاول تاني'}); }
  },3000);
});
app.get('/',(req,res)=>res.send('KIMO BOT شغال ✅'));
app.listen(10000,()=>console.log('شغال'));
