"use strict";
// Calculate in integer cents, applying expenses first when dates match.
function forecast(opening, movements) {
  const ordered = movements.slice().sort((a,b)=>a.date.localeCompare(b.date)||a.cents-b.cents);
  let balance=opening, minimum=opening;
  const rows=ordered.map(m=>{balance+=m.cents;minimum=Math.min(minimum,balance);return {...m,balance};});
  return {minimum, ending:balance, rows};
}
function parseCents(value) {
  if(typeof value!=="string"||!/^[-+]?(?:\d+(?:\.\d{1,2})?|\.\d{1,2})$/.test(value))return null;
  const cents=Math.round(Number(value)*100);
  return Number.isSafeInteger(cents)&&Math.abs(cents)<=100000000000?cents:null;
}
if(typeof module!=="undefined") module.exports={forecast,parseCents};
if(typeof document!=="undefined") {
 const root=document.getElementById("simulator");
 if(root){
 const L=JSON.parse(root.dataset.labels), opening=document.getElementById("opening"), currency=document.getElementById("currency"), movements=document.getElementById("movements"), status=document.getElementById("status"), results=document.getElementById("results"), projection=document.getElementById("projection"), minimum=document.getElementById("minimum"), ending=document.getElementById("ending"), add=document.getElementById("add"), clear=document.getElementById("clear");
 const dateAfter=days=>{const d=new Date();d.setDate(d.getDate()+days);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");};
 const today=dateAfter(0);
 function money(cents){return new Intl.NumberFormat(document.documentElement.lang,{style:"currency",currency:currency.value}).format(cents/100);}
 function field(label,type,value,css){const wrapper=document.createElement("label"), input=document.createElement("input");wrapper.textContent=label;input.type=type;input.value=value;input.className=css;if(type==="number"){input.step="0.01";input.required=true;}if(type==="date"){input.min=today;input.required=true;}wrapper.append(input);return wrapper;}
 function addMovement(date=dateAfter(1),description="",amount=""){if(movements.children.length>=30)return;const row=document.createElement("div");row.className="movement";row.append(field(L[2],"date",date,"date"),field(L[3],"text",description,"description"),field(L[4],"number",amount,"amount"));const remove=document.createElement("button");remove.type="button";remove.className="plain";remove.textContent=L[6];remove.addEventListener("click",()=>{row.remove();render();});row.append(remove);movements.append(row);render();}
 function render(){add.disabled=movements.children.length>=30;const start=parseCents(opening.value);const entries=[...movements.children].map(row=>({date:row.querySelector(".date").value,description:row.querySelector(".description").value,cents:parseCents(row.querySelector(".amount").value)}));
 projection.replaceChildren();
 if(start===null||entries.some(e=>!/^\d{4}-\d{2}-\d{2}$/.test(e.date)||e.date<today||e.cents===null)){status.textContent=L[11];status.className="negative";results.hidden=true;return;}
 const data=forecast(start,entries);results.hidden=false;minimum.textContent=money(data.minimum);ending.textContent=money(data.ending);minimum.classList.toggle("negative",data.minimum<0);ending.classList.toggle("negative",data.ending<0);status.textContent=data.minimum<0?L[14]:L[15];status.className=data.minimum<0?"negative":"";
 if(!entries.length){const p=document.createElement("p");p.className="empty";p.textContent=L[12];projection.append(p);return;}
 const table=document.createElement("table"), head=table.createTHead().insertRow();for(const name of [L[2],L[3],L[4],L[9]]){const th=document.createElement("th");th.scope="col";th.textContent=name;head.append(th);}const body=table.createTBody();for(const entry of data.rows){const tr=body.insertRow();for(const value of [new Intl.DateTimeFormat(document.documentElement.lang,{dateStyle:"medium",timeZone:"UTC"}).format(new Date(entry.date+"T00:00:00Z")),entry.description||"—",money(entry.cents),money(entry.balance)])tr.insertCell().textContent=value;if(entry.balance<0)tr.lastElementChild.className="negative";}projection.append(table);
 }
 root.addEventListener("input",render);currency.addEventListener("change",render);add.addEventListener("click",()=>{addMovement();movements.lastElementChild?.querySelector(".date")?.focus();});clear.addEventListener("click",()=>{movements.replaceChildren();render();});
 addMovement(dateAfter(3),L[16],"-600");addMovement(dateAfter(7),L[17],"-450");addMovement(dateAfter(12),L[18],"1500");render();
 }
}
