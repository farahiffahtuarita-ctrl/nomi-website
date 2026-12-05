/* ===== KOPPELING AANMELDFORMULIER =====
   Plak hieronder de link van je formulierdienst, bijvoorbeeld van Formspree:
   https://formspree.io/f/xxxxxxx
   Zolang dit leeg is, worden aanmeldingen NIET opgeslagen. */
var FORM_ENDPOINT = "";

(function(){
  var dlg=document.getElementById('aanmelden'), form=document.getElementById('aanmeld-form'),
      fout=document.getElementById('fout');
  function openForm(e){
    if(e) e.preventDefault();
    if(dlg.showModal){ if(!dlg.open) dlg.showModal(); } else { dlg.setAttribute('open',''); }
    form.naam.focus();
  }
  function sluit(){ if(dlg.close) dlg.close(); else dlg.removeAttribute('open'); }
  document.getElementById('open-aanmelden').addEventListener('click',openForm);
  document.getElementById('sluit').addEventListener('click',sluit);
  dlg.addEventListener('click',function(e){ if(e.target===dlg) sluit(); });
  if(location.hash==='#aanmelden') openForm();

  form.addEventListener('submit',function(e){
    e.preventDefault(); fout.textContent='';
    var naam=form.naam.value.trim(), email=form.email.value.trim();
    if(!naam){ fout.textContent='Vul je naam in.'; form.naam.focus(); return; }
    if(!email || !form.email.checkValidity()){ fout.textContent='Vul een geldig e-mailadres in.'; form.email.focus(); return; }
    if(!FORM_ENDPOINT){ fout.textContent='Aanmelden is nog niet gekoppeld. Probeer het later nog eens.'; console.warn('NOMI: FORM_ENDPOINT is leeg'); return; }
    var knop=form.querySelector('[type=submit]'); knop.disabled=true; knop.textContent='Even geduld…';
    fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({naam:naam,email:email})})
      .then(function(r){ if(!r.ok) throw new Error(r.status);
        document.getElementById('velden').hidden=true; document.getElementById('bedankt').hidden=false; })
      .catch(function(){ fout.textContent='Er ging iets mis. Probeer het nog eens.'; })
      .finally(function(){ knop.disabled=false; knop.textContent='Aanmelden'; });
  });
})();
