(() => {
  "use strict";
  const endpoint = "https://lgmyjrctjjuvmjquvtqo.supabase.co/functions/v1/chat-gateway";
  const publicKey = "sb_publishable_bOUEY1LO_xnBgmw3V60_aA_bjeWQmGn";
  const lang = (localStorage.getItem("toroLanguage") || document.documentElement.lang || navigator.language || "en").slice(0,2).toLowerCase();
  const copy = {
    fr:["Discuter avec Toro","Bonjour ! Comment pouvons-nous vous aider ?","Écrivez votre message…","Envoyer","L’assistant virtuel peut vous répondre automatiquement. Vous pouvez demander un conseiller.","L’assistant automatique n’est pas encore activé. Votre message sera transmis à l’équipe dès que possible.","Une erreur est survenue. Réessayez.","Vous demandez à parler à un conseiller. Votre message sera signalé à l’équipe.","Ne partagez jamais vos mots de passe, codes PIN, codes à usage unique ou identifiants bancaires."],
    en:["Chat with Toro","Hello! How can we help you?","Type your message…","Send","The virtual assistant can reply automatically. You can ask for a human adviser.","The automated assistant is not enabled yet. Your message will be sent to the team as soon as possible.","Something went wrong. Please try again.","You asked to speak with an adviser. Your message will be flagged for the team.","Never share passwords, PINs, one-time codes or bank login details."],
    de:["Mit Toro chatten","Hallo! Wie können wir Ihnen helfen?","Nachricht schreiben…","Senden","Der virtuelle Assistent kann automatisch antworten. Sie können einen Mitarbeiter anfordern.","Der automatische Assistent ist noch nicht aktiviert. Ihre Nachricht wird so bald wie möglich an das Team weitergeleitet.","Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.","Sie möchten mit einem Berater sprechen. Ihre Nachricht wird dem Team gemeldet.","Teilen Sie niemals Passwörter, PINs, Einmalcodes oder Bankzugangsdaten."],
    es:["Chatear con Toro","¡Hola! ¿Cómo podemos ayudarle?","Escriba su mensaje…","Enviar","El asistente virtual puede responder automáticamente. Puede solicitar un asesor.","El asistente automático aún no está activado. Su mensaje se enviará al equipo lo antes posible.","Se ha producido un error. Inténtelo de nuevo.","Ha solicitado hablar con un asesor. Su mensaje se señalará al equipo.","Nunca comparta contraseñas, PIN, códigos de un solo uso ni credenciales bancarias."],
    it:["Chatta con Toro","Salve! Come possiamo aiutarla?","Scriva il suo messaggio…","Invia","L’assistente virtuale può rispondere automaticamente. Può richiedere un consulente.","L’assistente automatico non è ancora attivo. Il suo messaggio sarà inoltrato al team appena possibile.","Si è verificato un errore. Riprovi.","Ha chiesto di parlare con un consulente. Il messaggio sarà segnalato al team.","Non condivida mai password, PIN, codici monouso o credenziali bancarie."],
    pt:["Conversar com a Toro","Olá! Como podemos ajudar?","Escreva a sua mensagem…","Enviar","O assistente virtual pode responder automaticamente. Pode pedir um consultor.","O assistente automático ainda não está ativo. A sua mensagem será enviada à equipa assim que possível.","Ocorreu um erro. Tente novamente.","Pediu para falar com um consultor. A sua mensagem será sinalizada à equipa.","Nunca partilhe palavras-passe, PIN, códigos de utilização única ou credenciais bancárias."],
    lt:["Kalbėtis su Toro","Sveiki! Kaip galime jums padėti?","Parašykite žinutę…","Siųsti","Virtualus asistentas gali atsakyti automatiškai. Galite paprašyti konsultanto.","Automatinis asistentas dar neįjungtas. Jūsų žinutė bus kuo greičiau perduota komandai.","Įvyko klaida. Bandykite dar kartą.","Paprašėte konsultanto. Jūsų žinutė bus pažymėta komandai.","Niekada nesidalykite slaptažodžiais, PIN kodais, vienkartiniais kodais ar banko prisijungimo duomenimis."],
    cs:["Chatovat s Toro","Dobrý den! Jak vám můžeme pomoci?","Napište zprávu…","Odeslat","Virtuální asistent může odpovídat automaticky. Můžete požádat o poradce.","Automatický asistent zatím není aktivován. Vaše zpráva bude co nejdříve předána týmu.","Došlo k chybě. Zkuste to znovu.","Požádali jste o poradce. Vaše zpráva bude označena pro tým.","Nikdy nesdělujte hesla, PINy, jednorázové kódy ani přihlašovací údaje k bankovnictví."],
    hr:["Razgovarajte s Torom","Pozdrav! Kako vam možemo pomoći?","Upišite poruku…","Pošalji","Virtualni asistent može automatski odgovarati. Možete zatražiti savjetnika.","Automatski asistent još nije aktiviran. Vaša će poruka biti proslijeđena timu čim bude moguće.","Došlo je do pogreške. Pokušajte ponovno.","Zatražili ste razgovor sa savjetnikom. Vaša će poruka biti označena timu.","Nikada ne dijelite lozinke, PIN-ove, jednokratne kodove ni podatke za pristup banci."],
    nl:["Chat met Toro","Hallo! Hoe kunnen we u helpen?","Typ uw bericht…","Verzenden","De virtuele assistent kan automatisch antwoorden. U kunt een adviseur vragen.","De automatische assistent is nog niet ingeschakeld. Uw bericht wordt zo snel mogelijk naar het team gestuurd.","Er is een fout opgetreden. Probeer het opnieuw.","U hebt gevraagd om een adviseur. Uw bericht wordt gemarkeerd voor het team.","Deel nooit wachtwoorden, pincodes, eenmalige codes of bankinloggegevens."],
    pl:["Czat z Toro","Dzień dobry! Jak możemy pomóc?","Wpisz wiadomość…","Wyślij","Wirtualny asystent może odpowiadać automatycznie. Możesz poprosić o doradcę.","Automatyczny asystent nie jest jeszcze aktywny. Wiadomość zostanie przekazana zespołowi najszybciej, jak to możliwe.","Wystąpił błąd. Spróbuj ponownie.","Poproszono o kontakt z doradcą. Wiadomość zostanie oznaczona dla zespołu.","Nigdy nie udostępniaj haseł, kodów PIN, jednorazowych kodów ani danych logowania do banku."],
    sk:["Chatovať s Toro","Dobrý deň! Ako vám môžeme pomôcť?","Napíšte správu…","Odoslať","Virtuálny asistent môže odpovedať automaticky. Môžete požiadať o poradcu.","Automatický asistent ešte nie je aktivovaný. Vaša správa bude čo najskôr odovzdaná tímu.","Vyskytla sa chyba. Skúste to znova.","Požiadali ste o poradcu. Vaša správa bude označená pre tím.","Nikdy nezdieľajte heslá, PIN kódy, jednorazové kódy ani prihlasovacie údaje do banky."],
    ro:["Discută cu Toro","Bună ziua! Cu ce vă putem ajuta?","Scrieți mesajul…","Trimite","Asistentul virtual poate răspunde automat. Puteți solicita un consultant.","Asistentul automat nu este încă activat. Mesajul va fi transmis echipei cât mai curând.","A apărut o eroare. Încercați din nou.","Ați solicitat un consultant. Mesajul va fi semnalat echipei."]
  };
  const t = copy[lang] || copy.en;
  const style = document.createElement("style");
  style.textContent = `
    #toro-chat-launch{position:fixed;right:20px;bottom:20px;z-index:9998;border:0;border-radius:999px;background:#c99a3b;color:#111a2f;padding:15px 20px;font-weight:800;box-shadow:0 8px 28px #0003;cursor:pointer}
    #toro-chat{position:fixed;right:20px;bottom:82px;z-index:9999;width:min(370px,calc(100vw - 24px));height:min(540px,calc(100dvh - 115px));background:#fff;border:1px solid #e5e7eb;border-radius:18px;box-shadow:0 18px 55px #0003;display:none;overflow:hidden;font:15px system-ui,sans-serif;color:#172033}
    #toro-chat.open{display:flex;flex-direction:column}#toro-chat header{background:#111a2f;color:#fff;padding:15px 16px;display:flex;justify-content:space-between;align-items:center}
    #toro-chat header strong{font-size:15px}#toro-chat-close{background:transparent;color:#fff;border:0;font-size:24px;cursor:pointer}
    #toro-chat-note{padding:10px 13px;background:#f8f5ed;color:#5b4a2b;font-size:12px;line-height:1.4}
    #toro-chat-messages{padding:14px;flex:1;overflow:auto;background:#f7f8fa;display:flex;flex-direction:column;gap:10px}
    .toro-chat-msg{max-width:88%;padding:10px 12px;border-radius:13px;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.4}
    .toro-chat-msg.visitor{align-self:flex-end;background:#111a2f;color:#fff;border-bottom-right-radius:4px}
    .toro-chat-msg.assistant,.toro-chat-msg.admin{align-self:flex-start;background:#fff;border:1px solid #e6e8ee;border-bottom-left-radius:4px}
    #toro-chat-form{display:flex;gap:8px;padding:12px;border-top:1px solid #e6e8ee}
    #toro-chat-input{min-width:0;flex:1;border:1px solid #d6dae2;border-radius:10px;padding:11px;font:inherit}
    #toro-chat-form button{border:0;border-radius:10px;background:#c99a3b;color:#111a2f;font-weight:800;padding:0 14px;cursor:pointer}
    #toro-chat-error{font-size:12px;color:#b42318;padding:0 13px 8px;min-height:14px}
    @media(max-width:480px){#toro-chat-launch{right:12px;bottom:12px}#toro-chat{right:12px;bottom:72px}}
  `;
  document.head.appendChild(style);
  const launch = document.createElement("button");
  launch.id = "toro-chat-launch"; launch.type = "button"; launch.textContent = "💬 " + t[0];
  const panel = document.createElement("section");
  panel.id = "toro-chat"; panel.setAttribute("aria-label", t[0]);
  panel.innerHTML = `<header><strong>TORO FINANCE GROUP</strong><button id="toro-chat-close" type="button" aria-label="Close">×</button></header><div id="toro-chat-note"></div><div id="toro-chat-messages" aria-live="polite"></div><div id="toro-chat-error"></div><form id="toro-chat-form"><input id="toro-chat-input" maxlength="3000" autocomplete="off" required><button type="submit"></button></form>`;
  document.body.append(launch,panel);
  const messages = panel.querySelector("#toro-chat-messages"), form = panel.querySelector("#toro-chat-form"), input = panel.querySelector("#toro-chat-input"), error = panel.querySelector("#toro-chat-error");
  panel.querySelector("#toro-chat-note").textContent = t[4] + " "+t[8];
  input.placeholder = t[2]; form.querySelector("button").textContent = t[3];
  let token = localStorage.getItem("toroChatToken") || "";
  let conversationId = localStorage.getItem("toroChatConversation") || "";
  let lastCount = -1, timer = null;
  const call = async (action, payload={}, chatToken=token) => {
    const res = await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json","apikey":publicKey,...(chatToken?{"x-chat-token":chatToken}:{})},body:JSON.stringify({action,...payload})});
    const data = await res.json().catch(()=>({}));
    if(!res.ok || !data.ok) throw new Error(data.error || "request_failed");
    return data;
  };
  function addMessage(role,body){const el=document.createElement("div");el.className="toro-chat-msg "+role;el.textContent=body;messages.appendChild(el);messages.scrollTop=messages.scrollHeight;}
  async function start(){
    if(token && conversationId) return;
    const data=await call("start",{language:lang});
    token=data.token;conversationId=data.conversation.id;
    localStorage.setItem("toroChatToken",token);localStorage.setItem("toroChatConversation",conversationId);
    if(!data.ai_available) panel.querySelector("#toro-chat-note").textContent=t[5] + " "+t[8];
    addMessage("assistant",t[1]);
  }
  async function refresh(){
    if(!token) return;
    try{
      const data=await call("history");
      if(data.messages.length!==lastCount){
        messages.innerHTML="";
        data.messages.forEach(m=>addMessage(m.sender_role==="visitor"?"visitor":m.sender_role==="admin"?"admin":"assistant",m.body));
        lastCount=data.messages.length;
      }
      if(!data.ai_available) panel.querySelector("#toro-chat-note").textContent=t[5];
    }catch(e){ if(e.message==="invalid_session"){localStorage.removeItem("toroChatToken");localStorage.removeItem("toroChatConversation");token="";conversationId="";} }
  }
  launch.addEventListener("click",async()=>{panel.classList.add("open");launch.style.display="none";try{await start();await refresh();}catch(e){error.textContent=t[6];}if(timer)clearInterval(timer);timer=setInterval(refresh,7000);input.focus();});
  panel.querySelector("#toro-chat-close").addEventListener("click",()=>{panel.classList.remove("open");launch.style.display="block";if(timer)clearInterval(timer);});
  form.addEventListener("submit",async e=>{
    e.preventDefault();const message=input.value.trim();if(!message)return;
    input.disabled=true;form.querySelector("button").disabled=true;error.textContent="";
    try{await start();addMessage("visitor",message);input.value="";const result=await call("send",{message});if(!result.ai_replied){panel.querySelector("#toro-chat-note").textContent=(result.human_handoff?t[7]:t[5]) + " "+t[8];}await refresh();}
    catch(e){error.textContent=e.message==="rate_limited"?t[6]:t[6];}
    finally{input.disabled=false;form.querySelector("button").disabled=false;input.focus();}
  });
})();