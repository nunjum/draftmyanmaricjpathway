{
const __stub={};const $=id=>document.getElementById(id)||(__stub[id]||(__stub[id]=document.createElement("div")));const ON=id=>!!document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const css=v=>getComputedStyle(document.body).getPropertyValue(v).trim();

/* sources */
const S=[
["ICJ, Summary of the Judgment of 19 Nov 2026","https://www.icj-cij.org/sites/default/files/case-related/178/178-20261119-sum-01-00-en.pdf"],
["Just Security, A landmark judgment that unsettles the law of genocide","https://www.justsecurity.org/165595/gambia-myanmar-unsettling-law-of-genocide/"],
["Oxford Law Blogs, A long road to justice for the Rohingya (Tavily)","https://blogs.law.ox.ac.uk/border-criminologies-blog/blog-post/2026/11/myanmars-genocide-confirmed-icj-its-long-road-justice"],
["France 24, Myanmar nationalists protest the ruling (Tavily)","https://www.france24.com/en/live-news/20261129-myanmar-nationalists-protest-un-court-s-genocide-ruling"],
["Soufan Center, Genocide ruling tests accountability (Tavily)","https://thesoufancenter.org/intelbrief-2026-november-24"],
["Foreign Policy, ICJ rules Myanmar committed genocide (Tavily)","https://foreignpolicy.com/2026/11/25/icj-myanmar-genocide-rohingya-trump"],
["Human Rights Watch, UN shared Rohingya data without informed consent (2021)","https://www.hrw.org/news/2021/06/15/un-shared-rohingya-data-without-informed-consent"],
["UNHCR Bangladesh, FAQ on data processing modalities","https://help.unhcr.org/bangladesh/support-in-bangladesh/frequently-asked-questions-on-improved-data-processing-modalities-between-the-government-of-bangladesh-and-unhcr/"],
["Al Jazeera, Myanmar confirms 180,000 eligible to return (2025)","https://www.aljazeera.com/news/2025/4/4/myanmar-confirms-180000-rohingya-eligible-to-return-bangladesh-says"],
["The Diplomat, UNHCR defends biometric enrollment push (2025)","https://sv7.thediplomat.com/2025/06/unhcr-defends-biometric-enrollment-push-for-rohingya-refugees"],
["WFP / UN Bangladesh, Needs-based food assistance (Apr 2026)","https://bangladesh.un.org/en/313030-wfp-introduces-needs-based-food-assistance-approach-rohingya-refugees-bangladesh"],
["MSF South Asia, Rohingya voices on rations","https://msfsouthasia.org/?p=23905"],
["IFRC, DREF Cox's Bazar Monsoon Response 2026","https://go-api.ifrc.org/api/DownloadFile/95362/MDRBD040do"],
["HRW, Landslides deadly for Rohingya refugees (Jul 2026)","https://www.hrw.org/news/2026/07/14/bangladesh-landslides-deadly-for-rohingya-refugees"],
["Arab News, Landslides kill 18 as record rains hit","https://www.arabnews.com/node/2650110/world"],
["UNB / HRW, Education funding $36M of $53M (Nov 2026)","https://unb.com.bd/category/Bangladesh/absence-of-formal-education-in-rohingya-camps-may-give-rise-to-lost-generation-of-refugees/200536"],
["UNICEF, Geneva briefing on children in Cox's Bazar","https://www.unicef.org/press-releases/geneva-palais-briefing-situation-children-coxs-bazar-bangladesh%E2%80%AF"],
["HRW, Education crisis for Rohingya refugee children (Nov 2026)","https://www.hrw.org/news/2026/11/16/bangladesh-education-crisis-for-rohingya-refugee-children"],
["ODI HPN, How funding cuts reshape Cox's Bazar","https://odihpn.org/en/publication/from-coverage-to-prioritisation-how-funding-cuts-are-reshaping-operational-decisions-in-coxs-bazar/"],
["UNHCR, 2026 JRP update","https://data.unhcr.org/en/documents/download/123106"],
["UEA working paper, wage evidence in host communities","https://ueaeprints.uea.ac.uk/id/eprint/93348/1/270422_Revision_version_Main_Document_Clean_version.pdf"],
["Rohingya protection sector update (via News Minimalist)","https://www.newsminimalist.com/articles/rohingya-refugees-in-bangladesh-face-rising-violence-and-funding-cuts-4094f4e9"],
["Sayari Graph, Myanmar Economic Corporation Limited","https://graph.sayari.com/resource/entity/HnScpf2HFS3-Qf_x-0qwLQ"],
["Sayari Graph, Myanma Economic Holdings Public Company Limited","https://graph.sayari.com/resource/entity/PNCfdPZenKKPQYzg0983yg"],
["BDRCS, PMO Operational Update May 2026","https://bdrcs.org/pmo-operational-update-may26/"],
["WFP, 2023 ration cuts and 2024 increase","https://www.globalsecurity.org/wmd/library/news/myanmar/2023/myanmar-231213-wfp01.htm"],
["Al Jazeera, Threatened cuts and Guterres visit (2025)","https://www.aljazeera.com/amp/news/2025/3/14/un-chief-visits-rohingya-refugees-amid-aid-funding-shortfall"],
["Daily Star, Tiered rations from April 2026","https://tds-images.thedailystar.net/rohingya-influx/news/rohingya-food-aid-be-slashed-next-month-4132381"],
["Asia Times, Rohingya justice now runs through the Arakan Army (Tavily)","https://asiatimes.com/2026/11/rohingya-genocide-justice-now-runs-through-the-arakan-army"],
["International Crisis Group, World Court finds Myanmar committed genocide (Tavily)","https://www.crisisgroup.org/qna/asia-pacific/myanmar/world-court-finds-myanmar-committed-genocide-against-rohingya"],
["The New Humanitarian, Who will deliver justice to the Rohingya? (Tavily)","https://www.thenewhumanitarian.org/analysis/2026/11/26/after-genocide-recognition-who-will-deliver-justice-rohingya"],
["Asia News Network, Can a new plan break the repatriation deadlock?","https://asianews.network/?p=304250"],
["UNHCR, Projected Global Resettlement Needs 2026 (Tavily)","https://reliefweb.int/report/world/unhcr-projected-global-resettlement-needs-2026"],
["UNHCR, 2026 PGRN summary (Tavily)","https://www.unhcr.org/publications/2026-projected-global-resettlement-needs-pgrn"],
["UN News, Record number of Rohingya died at sea in 2025","https://news.un.org/en/story/2026/04/1167320"],
["Dawn / Reuters, One in seven sea crossers missing or dead","https://www.dawn.com/news/1992797"],
["IOM–UNHCR, Over 500 feared dead off Myanmar (Jul 2026)","https://www.unhcr.org/my/node/26615"],
["bdnews24, 1,202,034 registered; 52% children (Nov 2026)","https://bdnews24.com/bangladesh/7a34c01658eb"],
["UNHCR data portal, Bangladesh operational overview","https://data.unhcr.org/es/country/bgd"],
["Arab News, Bangladesh halts Bhasan Char relocation","https://www.arabnews.pk/node/2627747/world"],
["Asia News Network, 30,000–35,000 births a year","https://asianews.network/myanmars-partial-rohingya-repatriation-plan-another-attempt-to-mislead-bangladesh/"],
["IASC, Operational Guidance on Data Responsibility in Humanitarian Action (2023)","https://emergency.unhcr.org/sites/default/files/2023-11/IASC%20Operational%20Guidance%20on%20Data%20Responsibility%20in%20Humanitarian%20Action%2C%202023.pdf"],
["UNHCR, Policy on the Protection of Personal Data of Persons of Concern","https://www.ictworks.org/wp-content/uploads/2017/10/UNHCR-data-protection-policy.pdf"],
["UNHCR UK, Your personal data: how UNHCR protects and uses it","https://help.unhcr.org/uk/your-personal-data-how-unhcr-protects-and-uses-it"],
["WFP, Bangladesh Country Brief, May 2026","https://reliefweb.int/report/bangladesh/wfp-bangladesh-country-brief-may-2026"],
["WFP, Strategic Evaluation on Targeting and Prioritization","https://gppi.net/assets/WFPEval2025FinalReport_2026-01-30-123754_qnkb.pdf"],
["BIICL, An historic finding of state responsibility for genocide","https://www.biicl.org/blog/147/the-gambia-v-myanmar-an-historic-finding-of-state-responsibility-for-genocide"],
["JURIST, Before setting Rohingya reparations, the ICJ must ask who was shut out","https://www.jurist.org/commentary/2026/12/before-setting-rohingya-reparations-the-icj-must-ask-who-was-shut-out"],
["International Commission of Jurists, Judgment must lead to real accountability and reparations","https://www.icj.org/myanmar-landmark-genocide-judgment-must-lead-to-real-accountability-and-reparations-for-rohingya-victims-and-survivors"],
["World Bank, $350 million grant for Rohingya and local communities (2020)","https://www.worldbank.org/en/news/press-release/2020/03/31/world-bank-provides-bangladesh-350-million-grant-for-local-communities-and-rohingya-in-coxs-bazar"],
["Myanmar Now, Junta-owned companies maintain international ties despite sanctions","https://myanmar-now.org/en/news/myanmars-junta-owned-companies-maintain-international-economic-ties-despite-sanctions"],
["CNBC, US export controls on MEC and MEHL (2021)","https://www.cnbc.com/2021/03/04/us-imposes-more-sanctions-on-myanmar-calls-on-china-to-help-end-coup.html"],
["Rohingya Joint Response Plan 2026","https://rohingyaresponse.org/wp-content/uploads/2026/05/Joint-Response-Plan-2026.pdf"],
["Global Humanitarian Overview 2026, Rohingya JRP","https://humanitarianaction.info/document/global-humanitarian-overview-2026/article/rohingya-joint-response-plan-jrp-1"],
["Sida, Humanitarian Crisis Analysis 2026: Bangladesh","https://cdn.sida.se/app/uploads/2026/09/25151119/Bangladesh-HCA-2026-September.pdf"],
["Reuters, Bangladesh has no more resources for Rohingya (2025)","https://www.investing.com/news/world-news/bangladesh-runs-out-of-resources-for-rohingya-refugees-4208425"],
["IOM, Bangladesh Crisis Response Plan 2026","https://crisisresponse.iom.int/response/bangladesh-crisis-response-plan-2026"]
];
const cite=i=>`<a href="${esc(S[i][1])}">${esc(S[i][0])}</a>`;

/* findings */
const L={icj:"The ruling",bio:"Biometric data",food:"Food",climate:"Climate",edu:"Education",econ:"Economy and protection",money:"Military finances"};
const F=[
{l:"icj",tier:1,st:"v",t:"Myanmar is the first state the ICJ has found responsible for genocide",p:"/icj/judgment/19-nov-2026",says:"By 9 votes to 6, the court found Myanmar committed genocide in northern Rakhine in 2016–17, and by 13 to 2 ordered it to investigate and prosecute suspects.",att:"The ICJ cannot enforce its rulings. Enforcement falls to the Security Council, where China and Russia can veto.",src:[0,1,2]},
{l:"icj",tier:1,st:"v",t:"Myanmar's government has rejected the ruling",p:"/icj/compliance",says:"President Min Aung Hlaing said his government will not comply with 'inappropriate' aspects; Naypyidaw called the 2017 operations counter-terrorism.",att:"Return, prosecution and compensation all depend on a government that rejects the finding. Nationalist protests followed on 29 November.",src:[3,4,5]},
{l:"icj",tier:2,st:"v",t:"Reparations are owed, but the amount comes later",p:"/icj/reparations",says:"Myanmar must enable safe, voluntary, dignified return, restore or replace property, compensate losses and fund rehabilitation.",att:"A later phase sets amount and form. Any claims process will need a way to identify victims.",src:[2,0]},
{l:"icj",tier:3,st:"c",t:"Six judges say the bar for proving intent was lowered",p:"/icj/dissent",says:"The majority inferred intent without first proving a pattern or plan, and held that a failure to prevent can be breached without a genocide finding.",att:"Contested in law, and it matters for other cases. Read the dissents before citing the standard.",src:[1]},
{l:"bio",tier:1,st:"c",t:"830,000 refugee records went to Myanmar with biometrics",p:"/data/repatriation-lists/2018-2021",says:"Bangladesh submitted at least 830,000 names with biometric and other data to Myanmar for repatriation checks.",att:"HRW found most refugees did not know; the consent receipt was in English. UNHCR disputes that it broke its rules.",src:[6]},
{l:"bio",tier:1,st:"v",t:"Refusing data processing can mean losing aid",p:"/data/registration/consent",says:"Bangladesh agencies including the Election Commission, passports office and telecom regulator can reach refugee data through a new state database.",att:"UNHCR says refusing processing may lead to deregistration. Consent given to keep food is not freely given.",src:[7]},
{l:"bio",tier:2,st:"v",t:"Myanmar has cleared 180,000 names, out of 800,000 sent",p:"/data/verification",says:"Myanmar confirmed 180,000 as eligible to return in April 2025, with 70,000 pending and 550,000 unverified.",att:"The list is now held by a state the court found responsible for genocide.",src:[8]},
{l:"bio",tier:2,st:"v",t:"Families who refused a biometric update were cut off",p:"/data/registration/refusals",says:"In 2025, 300 to 400 families in the registered camps lost food aid and services after refusing to take part.",att:"Shows the practical cost of saying no.",src:[9]},
{l:"food",tier:1,st:"v",t:"Two-thirds of refugees now get less than $12 a month",p:"/food/tiers/april-2026",says:"WFP moved to tiers of $12, $10 and $7 per person per month, set by assessed food insecurity.",att:"About a third stay at $12. The tier is attached to each family's registration record.",src:[10,27]},
{l:"food",tier:3,st:"c",t:"WFP says every tier meets the minimum food need",p:"/food/adequacy",says:"WFP says its food-gap analysis shows all tiers still meet minimum needs.",att:"Refugees told MSF a $10 ration lasts about 15 days. Independent nutrition data would settle this.",src:[10,11]},
{l:"climate",tier:1,st:"v",t:"Record monsoon rain hit the camps in July 2026",p:"/climate/monsoon-2026",says:"810 mm fell from 5 July, a record; 286 weather incidents in six days affected 26,119 refugees.",att:"At least 18 Rohingya were killed in landslides, most of them children.",src:[12,13,14]},
{l:"climate",tier:2,st:"v",t:"Shelter and risk funding is 40% covered",p:"/climate/preparedness",says:"UNHCR's funding for shelter and site risk management was 40% covered in July.",att:"New arrivals are left on unstable slopes without formal shelter.",src:[14]},
{l:"edu",tier:1,st:"v",t:"350,000 children are out of school in the camps",p:"/education/access",says:"Donors had pledged $36M of a reduced $53M education ask by mid-October 2026.",att:"UNICEF runs 83% of learning centres, so its funding cuts close most classrooms.",src:[15,16]},
{l:"edu",tier:3,st:"v",t:"A first refugee-led school was approved",p:"/education/community-schools",says:"Bangladesh approved a Rohingya NGO's primary school for 240 pupils in October 2026.",att:"Small, but a policy shift worth tracking against the ban on the national curriculum.",src:[17]},
{l:"econ",tier:2,st:"v",t:"The response is shrinking faster than the population",p:"/economy/funding",says:"The 2025 plan got 46% of $934.5M. The 2026 appeal is $710.5M, 26% lower, as 150,000+ new people arrived.",att:"Cuts fall on host communities too.",src:[18,19,24]},
{l:"econ",tier:1,st:"v",t:"Forced returns at the border have doubled",p:"/protection/refoulement",says:"Refoulement rose from 14% to 31% of protection incidents between 2025 and 2026, and sea departures more than doubled.",att:"For the first time it affected holders of refugee cards.",src:[21]},
{l:"econ",tier:3,st:"c",t:"Did the influx cut local wages by 31%?",p:"/economy/host-wages",says:"One study links the influx to a 31% drop in local wages in Cox's Bazar.",att:"An IPA study contradicts it. Treat as open.",src:[20]},
{l:"money",tier:2,st:"v",t:"The army's two conglomerates are sanctioned across six jurisdictions",p:"/sayari/mec+mehl",says:"Sayari lists MEC and MEHL on US OFAC, UK, EU, Australian, Canadian and Swiss sanctions lists, both state-owned.",att:"These firms fund the military the court found responsible.",src:[22,23]},
{l:"money",tier:2,st:"v",t:"Their subsidiaries reach gems, beer, ports, mobile money and mining",p:"/sayari/subsidiaries",says:"Sayari's first-level holdings include Dagon Brewery, Mytel Wallet, Hlaing Inland Terminal, Shwe Innwa Gems and coal and gypsum mines.",att:"Most subsidiaries are not listed themselves but are flagged under the OFAC 50% rule.",src:[22,23]},
{l:"money",tier:3,st:"u",t:"Did conglomerate revenue fund the 2017 operations?",p:"/sayari/2017-link",says:"The corporate graph shows ownership and sanctions, not budgets.",att:"Not something this toolset can confirm. Needs UN fact-finding reports and budget records.",src:[]}
];
const TI={1:["Most urgent","needs action now","d1"],2:["Urgent","needs action soon","d2"],3:["Contested or unconfirmed","sources disagree or evidence is missing","d3"]};
const ST={v:["verified","v","var(--green)"],c:["contested","c","var(--red)"],u:["couldn't confirm","u","var(--grey)"]};
let lens="all",tier=0;

/* topic filter */
const chips=()=>{$("chips").innerHTML=[["all","All topics"],...Object.entries(L)].map(([k,t])=>`<button type="button" class="chip" data-l="${k}" aria-pressed="${k===lens}">${esc(t)}</button>`).join("")};
const TSUM={
all:["All topics","Twenty findings across seven topics, from the court's ruling to the companies that fund Myanmar's army. Most are confirmed by two or more sources; five are contested or could not be confirmed.",[["20","findings"],["8","most urgent"],["7","topics"],["5","contested or unconfirmed"]]],
icj:["The ruling","The court found Myanmar responsible for genocide and ordered prosecutions and reparations, but it has no way to enforce them. Myanmar's government has rejected parts of the ruling, and six judges dissented on how intent was proved.",[["9–6","judges finding genocide"],["13–2","ordering investigation and prosecution"],["10,000+","killed in 2016–17"],["2 years","for Myanmar's reparations report"]]],
bio:["Biometric data","The registry that unlocks food and shelter also holds refugees' fingerprints and iris scans, and hundreds of thousands of records have reached Myanmar. Refusing to have data processed can mean losing aid.",[["830,000","records sent to Myanmar, 2018–21"],["180,000","cleared by Myanmar to return"],["300–400","families cut off after refusing"],["3","more Bangladeshi agencies with access"]]],
food:["Food","Since April 2026 each family's food voucher depends on how food-insecure it is judged to be. About a third keep the full amount; refugees say a $10 ration lasts about half a month.",[["$12 · $10 · $7","per person per month"],["~1 in 3","keep the full $12"],["~15 days","a $10 ration lasts"],["35%","of households food-insecure"]]],
climate:["Climate","The camps sit on steep, cleared hills, and the July 2026 monsoon brought record rain and deadly landslides while shelter and site-risk work was less than half funded.",[["810 mm","record rain from 5 July 2026"],["286","weather incidents in six days"],["26,119","refugees affected"],["40%","of shelter and site-risk funding met"]]],
edu:["Education","Hundreds of thousands of children are out of school as funding falls, and Bangladesh bars refugee children from its national curriculum. A first refugee-led school was approved in October 2026.",[["350,000","children out of school"],["$36M of $53M","education funding pledged"],["83%","of learning centres run by UNICEF"],["240","pupils at the first refugee-led school"]]],
econ:["Economy and protection","Funding is falling faster than the population is growing, and forced returns at the border have doubled. Whether the refugees lowered local wages is still disputed.",[["$710.5M","2026 appeal"],["−26%","compared with 2025"],["46%","of the 2025 plan funded"],["14% → 31%","refoulement share of incidents"]]],
money:["Military finances","Myanmar's army owns two conglomerates, both sanctioned by six governments, with holdings in beer, gems, ports, mobile money and mining. Open trade records show little of their business.",[["6","governments sanctioning MEC and MEHL"],["20","holdings mapped in Sayari"],["24","trade records for MEC"],["0","trade records for MEHL"]]]};
const tsumR=()=>{const [t,txt,st]=TSUM[lens]||TSUM.all;$("tsum").innerHTML=`<div><h3>${esc(t)}</h3><p>${esc(txt)}</p></div><div class="tstats">${st.map(([v,l])=>`<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("")}</div>`};
const run=()=>{tsumR();const set=F.filter(f=>lens==="all"||f.l===lens);$("log").textContent=`${set.length} findings from ${new Set(set.flatMap(f=>f.src)).size} sources: ${set.filter(f=>f.tier===1).length} most urgent, ${set.filter(f=>f.tier===2).length} urgent, ${set.filter(f=>f.tier===3).length} contested or unconfirmed.`;chips();renderFindings()};
$("chips").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;lens=b.dataset.l;tier=0;run()});



/* findings render */
const renderFindings=()=>{const base=F.filter(f=>lens==="all"||f.l===lens);
 $("tiers").innerHTML=[1,2,3].map(n=>`<button type="button" class="tab" data-t="${n}" aria-pressed="${tier===n}"><b><span class="dot ${TI[n][2]}"></span>${TI[n][0]}<span class="n">${base.filter(f=>f.tier===n).length}</span></b><small>${TI[n][1]}</small></button>`).join("");
 const set=base.filter(f=>!tier||f.tier===tier);
 const cnt=k=>set.filter(f=>f.st===k).length;
 $("tallyList").innerHTML=Object.keys(ST).map(k=>`<li><span class="dot" style="background:${ST[k][2]}"></span><span>${ST[k][0]}</span><b>${cnt(k)}</b></li>`).join("")+`<li><span class="dot" style="background:var(--line)"></span><span>shown of ${F.length}</span><b>${set.length}</b></li>`;
 $("stack").innerHTML=Object.keys(ST).map(k=>`<i style="flex-grow:${cnt(k)};background:${ST[k][2]}" title="${ST[k][0]}: ${cnt(k)}"></i>`).join("");
 $("list").innerHTML=set.length?set.map((f,i)=>`<details class="find"${i===0?" open":""}><summary><span class="dot ${TI[f.tier][2]}"></span><span><span class="t">${esc(f.t)}</span><span class="path">${esc(L[f.l])}</span></span><span class="stat ${ST[f.st][1]}">${ST[f.st][0]}</span></summary><div class="proof"><div><h4>What the record says</h4>${esc(f.says)}</div><div><h4>What needs attention</h4>${esc(f.att)}</div><div><h4>Sources</h4>${f.src.length?f.src.map(cite).join("<br>"):"No source could confirm this."}</div></div></details>`).join(""):`<p class="note">No findings in this tier for this lens.</p>`};
$("tiers").addEventListener("click",e=>{const b=e.target.closest(".tab");if(!b)return;tier=tier===+b.dataset.t?0:+b.dataset.t;renderFindings()});

/* re-check */
const RC=[["Food voucher per person","2023","$8 after two cuts","Apr 2026","$12, $10 or $7 by tier"],["Myanmar's legal position","2020","Provisional measures ordered","Nov 2026","Genocide found 9–6, final"],["Who can read refugee data","2018–21","UNHCR, Bangladesh, then Myanmar","2026","Also Election Commission, passports, telecom regulator"],["People in the camps","2024","About 1 million","May 2026","1,197,411 with new arrivals"]];
$("rc").innerHTML=RC.map(r=>`<div class="rc"><h3>${esc(r[0])}</h3><div class="row"><span class="mono">was</span><span>${esc(r[2])} <span class="note">(${esc(r[1])})</span></span></div><div class="row now"><span class="mono">now</span><span><b>${esc(r[4])}</b> <span class="note">(${esc(r[3])})</span></span></div></div>`).join("");

/* modules */
const M=[
{id:"icj",k:"Topic 1 of 6 · 4 findings",t:"What did the court actually decide?",v:["9–6","13–2","Art. II(c) rejected"]},
{id:"bio",k:"Topic 2 of 6 · 4 findings",t:"Where does a refugee's fingerprint go?",v:["PRIMES","830,000","180,000"]},
{id:"food",k:"Topic 3 of 6 · 2 findings",t:"What is a month of food worth?",v:["$12","$10","$7"]},
{id:"climate",k:"Topic 4 of 6 · 2 findings",t:"What happens when the hills give way?",v:["810 mm","286 incidents","40% funded"]},
{id:"edu",k:"Topic 5 of 6 · 2 findings",t:"Who gets to go to school?",v:["350,000 out","$36M of $53M"]},
{id:"money",k:"Topic 6 of 6 · 3 findings",t:"Who funds the army the court judged?",v:["MEC","MEHL","Sayari"]}
];
$("cats").innerHTML=M.map(m=>`<button type="button" class="card" data-m="${m.id}" aria-expanded="false" aria-controls="drawer"><span class="k">${esc(m.k)}</span><h3>${esc(m.t)}</h3><span class="path">Open topic</span><span class="viz">${m.v.map(x=>`<span>${esc(x)}</span>`).join("")}</span></button>`).join("");
let open=null,ro=null;
const fig=(id,fn)=>{const s=document.createElementNS("http://www.w3.org/2000/svg","svg");$(id).appendChild(s);if(ro)ro.disconnect();ro=new ResizeObserver(()=>fn(s));ro.observe(s)};

const D={
icj:()=>`<div class="two"><div><h3>The vote, judge by judge</h3><div class="votes">${[["Myanmar committed genocide (Art. II a, b, d)",9,6],["Must investigate and prosecute suspects",13,2]].map(([l,a,n])=>`<div class="vote"><span>${esc(l)}</span><b>${a}–${n}</b><div class="bar">${"<i></i>".repeat(a)}${'<i class="n"></i>'.repeat(n)}</div></div>`).join("")}<div class="vote"><span>Art. II(c), conditions of life meant to destroy</span><b>rejected</b></div></div></div><div><h3>Facts the court established</h3><div class="rows">${[["Killed in 2016–17","10,000+",80],["Raped","1,834+",30],["Rohingya in northern Rakhine before 2017","815,000",100],["Fled to Bangladesh","700,000+",86]].map(r=>`<div class="mrow"><span>${r[0]}</span><b>${r[1]}</b><div class="m"><i style="width:${r[2]}%"></i></div></div>`).join("")}</div><p class="note" style="margin-top:10px">Killings were about 1.2% of the protected part of the group. Bars are scaled within each fact, not to each other.</p></div></div>`,
bio:()=>`<p>Select a station.</p><div class="route"><div class="col c1">${nodes(1)}</div><div class="col c2">${nodes(2)}</div><div class="col c3">${nodes(3)}</div></div><div class="dbox" id="dbox" aria-live="polite"></div>`,
food:()=>`<div class="two"><div><h3>Voucher per person per month, US$</h3><div class="fig" id="ration"></div><p class="note">2024 changes are not individually sourced; the line joins reported values. Bhasan Char tiers are $1 higher.</p></div><div><h3>Your household's month</h3><div class="calc"><label class="f" for="hh">Household size<input id="hh" type="range" min="1" max="12" value="6"></label><label class="f" for="tier">Assessed tier<select id="tier"><option value="12">Extremely food insecure, $12</option><option value="10" selected>Highly food insecure, $10</option><option value="7">Food insecure, $7</option></select></label></div><div class="out" id="calcOut" style="margin-top:14px"></div><p class="note" id="calcNote"></p><p class="note">Refugees are not allowed to work legally, so the voucher is most of a household's food.</p></div></div>`,
climate:()=>`<div class="two"><div><h3>Monsoon, July 2026</h3><div class="rows">${[["Rain since 5 July, a record","810 mm",100,1],["Weather incidents, 4–9 July","286",60],["Refugees affected, 4–9 July","26,119",75],["Landslides in the same days","95",30,1],["Shelter and risk funding covered","40%",40,1]].map(r=>`<div class="mrow"><span>${r[0]}</span><b>${r[1]}</b><div class="m"><i class="${r[3]?"r":""}" style="width:${r[2]}%"></i></div></div>`).join("")}</div></div><div><h3>Forest under the camps</h3><p>The first settlements cleared 1,502 ha of forest. By 2019 more than 3,230 ha of reserved forest had been lost, which loosens slopes and raises landslide risk each monsoon.</p><label class="f" for="rain">Drag to compare rainfall<input id="rain" type="range" min="100" max="810" value="810"></label><p class="out" id="rainOut"></p></div></div>`,
edu:()=>`<div class="two"><div><h3>Funding and reach</h3><div class="rows">${[["Education ask funded by mid-October 2026","$36M of $53M",68],["Children out of school (UNICEF, Oct 2025)","350,000",80,1],["Learning centres run by UNICEF","83%",83],["Children to get Myanmar-curriculum classes with state funds","200,000",45]].map(r=>`<div class="mrow"><span>${r[0]}</span><b>${r[1]}</b><div class="m"><i class="${r[3]?"r":""}" style="width:${r[2]}%"></i></div></div>`).join("")}</div></div><div><h3>The policy line</h3><p>Bangladesh bars Rohingya children who arrived after 2017 from national schools, the Bangla language and its formal curriculum, to prevent long-term integration. Teaching uses Myanmar's curriculum instead, and in October 2026 a first refugee-led school for 240 pupils was approved.</p></div></div>`,
money:()=>`<div class="two"><div><h3>First-level holdings in Sayari</h3><div class="fig" id="net" style="min-height:460px"></div><div class="legend"><span><i style="background:var(--red)"></i>Sanctioned in its own right</span><span><i style="background:var(--ink)"></i>Owned by a sanctioned parent</span></div></div><div><h3 id="netT">Select a company</h3><div class="dbox" id="netD" style="margin-top:0">Each node opens its Sayari record. The graph shows 10 of the first 25 holdings returned for each parent.</div><ul class="sublist" id="netL"></ul></div></div>`
};
const ROUTE=[
{c:1,id:"fam",t:"Refugee family",s:"fingerprints, iris, photo",b:"Joint registration records fingerprints, iris scans, photographs and biographic data, plus family composition, place of origin and relatives abroad. Biometrics cannot be changed if leaked."},
{c:2,id:"reg",t:"Joint GoB–UNHCR registry",s:"stored in UNHCR's PRIMES",b:"UNHCR says refusing data processing may lead to deregistration. In 2025, 300 to 400 families who refused a biometric update lost food aid and services. Biometric identification of new arrivals began in January 2025."},
{c:2,id:"card",t:"Assistance card",s:"food, shelter, school",b:"Cards unlock WFP vouchers and services. Since April 2026 the registry also links each household to a ration tier of $12, $10 or $7."},
{c:3,id:"bd",t:"Bangladesh state database",s:"EC, passports, telecom",b:"The Election Commission, Department of Immigration and Passports and telecom regulator can reach refugee data through a database built by the Bangladesh Computer Council."},
{c:3,id:"mm",risk:1,t:"Myanmar authorities",s:"830,000 names, 2018–21",b:"At least 830,000 names went to Myanmar with biometric data. HRW found most refugees did not understand this. Myanmar confirmed 180,000 as eligible to return in April 2025, and now rejects the ICJ ruling."},
{c:3,id:"rep",risk:1,t:"Future reparations register",s:"not yet created",b:"The ICJ ordered compensation, to be set later. Victims will need to be identified, and the registry is the obvious source. Its governance now matters for justice as well as aid."}
];
const nodes=c=>ROUTE.filter(x=>x.c===c).map(x=>`<button type="button" class="node${x.risk?" risk":""}" data-n="${x.id}" aria-pressed="false">${esc(x.t)}<small>${esc(x.s)}</small></button>`).join("");
const pickNode=id=>{const n=ROUTE.find(x=>x.id===id);document.querySelectorAll(".node").forEach(b=>b.setAttribute("aria-pressed",b.dataset.n===id));$("dbox").innerHTML=`<h3 style="color:${n.risk?"var(--red)":"var(--blue)"}">${esc(n.t)}</h3><p style="margin:0">${esc(n.b)}</p>`};

/* ration chart */
const pts=[["2023-01",12],["2023-03",10],["2023-06",8],["2024-01",10],["2025-03",12.5],["2026-03",12]];
const t0=Date.UTC(2023,0,1),t1=Date.UTC(2026,11,31);
const tm=s=>{const [y,m]=s.split("-");return Date.UTC(+y,+m-1,1)};
const drawRation=s=>{const W=s.clientWidth,H=s.clientHeight,nar=W<480,Lm=34,R=nar?40:64,T=16,B=28;const x=t=>Lm+(t-t0)/(t1-t0)*(W-Lm-R),y=v=>T+(1-v/14)*(H-T-B);const ink="var(--ink)",red="var(--red)";let g="";
 [0,4,8,12].forEach(v=>{g+=`<line x1="${Lm}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${Lm-6}" y="${y(v)+4}" text-anchor="end">$${v}</text>`});
 [2023,2024,2025,2026].forEach(yr=>{g+=`<text x="${x(Date.UTC(yr,0,1))+3}" y="${H-6}">${nar?"’"+String(yr).slice(2):yr}</text>`});
 let d="";pts.forEach((p,i)=>{const X=x(tm(p[0])),Y=y(p[1]);d+=!i?`M${X},${Y}`:i===4?` L${X},${Y}`:` H${X} V${Y}`});const xa=x(tm("2026-04"));d+=` H${xa}`;
 g+=`<path d="${d}" fill="none" stroke="${ink}" stroke-width="3"/>`;
 [12,10,7].forEach(v=>{g+=`<path d="M${xa},${y(12)} V${y(v)} H${W-R}" fill="none" stroke="${red}" stroke-width="${v===7?3.5:2}"/><text x="${W-R+5}" y="${y(v)+4}">$${v}</text>`});
 pts.forEach(p=>{g+=`<circle cx="${x(tm(p[0]))}" cy="${y(p[1])}" r="4" fill="var(--bg)" stroke="${ink}" stroke-width="2"/>`});
 g+=`<text x="${x(tm("2023-06"))+6}" y="${y(8)+20}">$8 low</text>`;s.innerHTML=g};

/* sayari network */
const NET={MEC:{id:"HnScpf2HFS3-Qf_x-0qwLQ",n:"Myanmar Economic Corporation",kids:[["Dagon Brewery","K3WxkUO5gHJl7uti1J-pcQ",1],["MEC Ship Breaking Service","3Fcewn8plPUN6SoDOzY4Eg",1],["MEC Marble Mine","urotwnW0dCYcZjvSmHkWrw",1],["Mytel Wallet International","d96UlnhP2KI3u9jUCU9dYA",0],["Myanmar Mobile Money Services","rxCVOaEyJhgGQBQDrJX1cw",0],["Coal Mine (Maw Taung)","BVsbKAskuALs0BSObmw97A",0],["Sugar mill (Kanbalu)","F4_dLwc16obery40S8DCDQ",0],["No. 2 Steel Mill (Myaungdagar)","UdzzP8rCL5FBEIDTeUW8sQ",0],["Tristar Tyre Manufacturing","aPfiB_tr2p9jH6YU8TubYQ",0],["Kan Thar Yar Specialist Hospital","2eaKUOck8-fxeVz3bVP09A",0]]},
MEHL:{id:"PNCfdPZenKKPQYzg0983yg",n:"Myanma Economic Holdings",kids:[["Bandoola Transportation","o0t8tqPfLC-fRRuvR137QQ",1],["Myawaddy Travel Services","n4KyicUfV0frbyzZL5F71A",1],["Mon Hsu Jewellery","-lZ2V8W8uvPctfqYQL5o5A",0],["Shwe Innwa Gems","7XTBU6GeQu-9a0Ow5tJa_w",0],["Lann Pyi Marine","kI_WigMcIdej0qShLzPvRw",0],["Hlaing Inland Terminal","PeC0sCeVcX6HKmINX-gauw",0],["Kayah State Mineral Production","A9Ve6JuRbHsvLE3l-Awc2g",0],["Golden Land Tobacco","3BBKqh-Dh3ow0d_2skq_kA",0],["Myawaddy Agricultural Services","3Ob2vxCJKCl6n9ZW-xd6qA",0],["Pyinmabin Industrial Zone","Zz5BHgOxxs3a11jo46r6iQ",0]]}};
const url=id=>"https://graph.sayari.com/resource/entity/"+id;
const showNet=(name,id,parent,sanc)=>{$("netT").textContent=name;$("netD").innerHTML=`<p style="margin:0 0 6px">${parent?`Owned by ${esc(parent)}. `:""}${sanc?"Sanctioned in its own right.":parent?"Flagged in Sayari under the OFAC 50% rule through its parent.":"State-owned; sanctioned by the US, UK, EU, Australia, Canada and Switzerland."}</p><a href="${esc(url(id))}">Open in Sayari Graph</a>`};
const drawNet=s=>{const W=s.clientWidth,H=s.clientHeight,nar=W<520;const red="var(--red)",ink="var(--ink)";let g="";
 const hubs=[["MEC",W*.5,H*.25,-1],["MEHL",W*.5,H*.75,1]];
 g+=`<line x1="${W/2}" y1="${H*.25}" x2="${W/2}" y2="${H*.75}" stroke="var(--line)" stroke-dasharray="4 4"/>`;
 hubs.forEach(([k,cx,cy,dir])=>{const h=NET[k],n=h.kids.length,r=Math.min(W*.36,H*.24);
  const half=Math.ceil(n/2),band=H*.4,dx=nar?W*.3:W*.13;
  h.kids.forEach(([nm,id,sc],i)=>{const side=i<half?-1:1,j=i<half?i:i-half,cnt=i<half?half:n-half;const nx=cx+side*dx,ny=cy-band/2+band*(cnt>1?j/(cnt-1):.5);
   g+=`<line x1="${cx}" y1="${cy}" x2="${nx}" y2="${ny}" stroke="var(--line)"/><g class="nn" data-k="${k}" data-i="${i}" tabindex="0" role="button" aria-label="${esc(nm)}" style="cursor:pointer"><circle cx="${nx}" cy="${ny}" r="${nar?7:8}" fill="${sc?red:ink}"/>${nar?"":`<text x="${nx+side*12}" y="${ny+4}" text-anchor="${side<0?"end":"start"}">${esc(nm.length>24?nm.slice(0,23)+"…":nm)}</text>`}</g>`});
  g+=`<g class="nn" data-k="${k}" data-i="-1" tabindex="0" role="button" aria-label="${esc(h.n)}" style="cursor:pointer"><circle cx="${cx}" cy="${cy}" r="24" fill="${red}"/><text x="${cx}" y="${cy+4}" text-anchor="middle" style="fill:#fff;stroke:none;font-weight:600">${k}</text></g>`});
 s.innerHTML=g};
const netClick=e=>{const g=e.target.closest(".nn");if(!g)return;const h=NET[g.dataset.k],i=+g.dataset.i;if(i<0)showNet(h.n,h.id,null,1);else{const [nm,id,sc]=h.kids[i];showNet(nm,id,h.n,sc)}};

const openMod=id=>{const dr=$("drawer");document.querySelectorAll(".card").forEach(c=>c.setAttribute("aria-expanded",c.dataset.m===id&&open!==id));if(open===id){dr.hidden=true;open=null;if(ro)ro.disconnect();return}open=id;const m=M.find(x=>x.id===id);
 dr.hidden=false;dr.innerHTML=`<div class="dhead"><div><h2 style="margin:0">${esc(m.t)}</h2></div><button class="btn ghost" type="button" id="closeD">Close</button></div>`+D[id]();
 $("closeD").addEventListener("click",()=>openMod(id));
 if(id==="bio"){dr.querySelector(".route").addEventListener("click",e=>{const b=e.target.closest(".node");if(b)pickNode(b.dataset.n)});pickNode("mm")}
 if(id==="food"){fig("ration",drawRation);const calc=()=>{const n=+$("hh").value,v=+$("tier").value;$("calcOut").textContent=`${n} people · $${n*v} a month`;$("calcNote").textContent=v<12?`The old flat ration paid this household $${n*12}. That is $${n*(12-v)} less a month, about $${(n*v/30).toFixed(2)} a day for everyone.`:"Same as the old flat ration."};$("hh").addEventListener("input",calc);$("tier").addEventListener("change",calc);calc()}
 if(id==="climate"){const r=()=>{const v=+$("rain").value;$("rainOut").textContent=`${v} mm · ${Math.round(v/810*100)}% of July 2026`};$("rain").addEventListener("input",r);r()}
 if(id==="money"){fig("net",drawNet);const n=$("net");n.addEventListener("click",netClick);n.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();netClick(e)}});$("netL").innerHTML=Object.entries(NET).flatMap(([k,h])=>h.kids.map(([nm,id])=>`<li><a href="${esc(url(id))}">${esc(nm)}</a> <span class="note">${k}</span></li>`)).join("")}
 dr.scrollIntoView({block:"nearest"})};
$("cats").addEventListener("click",e=>{const c=e.target.closest(".card");if(c)openMod(c.dataset.m)});

/* research */
const RQ=[
{id:"a",rec:1,t:"Biometrics after a genocide finding",q:"After the ICJ's 2026 finding that Myanmar committed genocide, what governance model would let the Rohingya biometric registry serve aid, repatriation and reparations without exposing survivors to the state the court found responsible?",lens:"data protection, consent under dependency, duty to prevent, humanitarian data responsibility",
 search:{tools:"Web search, Tavily search and extraction",queries:["Rohingya biometric data UNHCR shared Myanmar","UNHCR Bangladesh data processing modalities","Myanmar verified Rohingya eligible return biometric list","IASC data responsibility biometric refugees","UNHCR personal data policy country of origin"]},
 sum:"The registry that unlocks food and shelter in Cox's Bazar is also the most complete record of who the Rohingya are, and a large part of it has already reached Myanmar. The ruling raises the stakes: Myanmar must now enable return and compensate victims, which will need identity data, yet the court has found the same state responsible for genocide. Humanitarian guidance foresees this pressure, but in practice refugees have little real choice over how their data is used.",
 ev:[["Bangladesh sent at least 830,000 names with biometric and other data to Myanmar in 2018–21. Most refugees interviewed by HRW did not understand this, and the consent receipt was in English; UNHCR disputes that it broke its rules.",[6]],["Myanmar has confirmed 180,000 of about 800,000 names as eligible to return, leaving 550,000 unverified.",[8]],["UNHCR says refusing data processing may lead to deregistration, and Bangladesh's Election Commission, passports office and telecom regulator can now reach refugee data through a state database.",[7]],["In 2025, 300 to 400 families who refused a biometric update were cut off from food aid and services.",[9]],["UNHCR's data protection policy treats fingerprints and iris images as personal data and keeps applying after people are no longer of concern to UNHCR.",[42]],["In other countries UNHCR tells refugees it will not share their personal data with the authorities of their country of origin.",[43]],["The IASC's 2023 guidance uses a camp iris-scan example: where biometrics cannot rest on consent, agencies need a procedure for objections and should expect pressure from national authorities to hand over the whole camp's biometrics.",[41]],["The judgment orders reparation to the Rohingya as a group and as individuals, with Myanmar reporting within two years; it does not say who will identify beneficiaries.",[46]],["Myanmar's president says his government will not comply with \"inappropriate\" aspects of the ruling.",[3]]],
 fi:["Consent is compromised by design: registration is the gateway to food, so saying no has a direct material cost.","Data already given to Myanmar cannot be recalled, and biometrics cannot be changed once exposed.","Reparations create a new and legitimate need to identify victims, but no body has been named to hold that data.","Access to refugee data inside Bangladesh widened in 2025–26, while the main legal safeguard is a 2025 ordinance.","Bangladesh practice departs from the \"no sharing with the country of origin\" standard UNHCR states elsewhere."],
 an:"Three uses now compete for the same records. Aid needs accurate, frequently updated data; repatriation, as designed since 2018, means sending names to Myanmar; reparations need a trustworthy list of victims. The ruling changes the risk calculation for the second use, because the receiving state is now a judged perpetrator that rejects parts of the judgment. A defensible model would separate the uses: aid data kept for aid, no further transfers to Myanmar without verified compliance, and a survivor register held by a neutral custodian with refugees able to see and correct their entries.",
 im:["Policy: pause further transfers to Myanmar until compliance with the ruling is verified, and publish an independent review of what was shared in 2018–21.","Policy: offer an objection route for biometric updates that does not cut off food, as the IASC guidance expects.","Reparations: design the victim register now, with survivors, before Myanmar's two-year report sets the terms.","Research: rely on documents and published testimony rather than new interviews, and request the data protection impact assessment for the state database."],
 gaps:["No public impact assessment for the Bangladesh Computer Council database was found.","What Myanmar has done with the 830,000 records is unknown."]},
{id:"b",t:"Algorithmic ration tiers",q:"How accurate and fair is the vulnerability classification behind WFP's April 2026 tiered rations, who is misclassified, and what appeal and audit routes do refugees have?",lens:"automated targeting, exclusion error, accountability",
 search:{tools:"Web search, Tavily search",queries:["WFP Rohingya April 2026 differentiated rations","WFP Rohingya targeting vulnerability assessment exclusion errors","Rohingya food rations funding cuts WFP 2026"]},
 sum:"Since April 2026 a household's food voucher depends on how food-insecure a targeting exercise judges it to be. WFP reports a smooth roll-out, but there are no published error rates for Cox's Bazar, and WFP's own global evaluation finds that it does not track who is wrongly excluded and that appeal routes rarely work.",
 ev:[["From 1 April 2026 WFP sets monthly entitlements by household food-security status through a Targeting and Prioritization Exercise, while keeping every household covered.",[44]],["The tiers are $12, $10 and $7 per person per month; about a third of refugees stay at $12.",[10,27]],["WFP reports initial resistance and a temporary rise in community feedback in the first month.",[44]],["Refugees told MSF that a $10 ration lasts about 15 days.",[11]],["WFP's strategic evaluation finds inclusion and exclusion errors are not systematically tracked and that feedback channels rarely work as a way to appeal targeting decisions.",[45]],["About 35% of refugee households face food insecurity and the same share have no income.",[53]]],
 fi:["Classification now decides how much food a family gets, in a population that cannot legally work.","No Cox's Bazar data on misclassification has been published.","Appeals are the main safeguard against exclusion errors, and WFP's own evaluators judge them weak.","The rise in feedback after roll-out suggests classifications are being disputed."],
 an:"Targeting is a reasonable response to a funding gap, but the costs of error are uneven. Wrongly placing a family in the $7 tier cuts its food by more than 40% with few ways to recover the difference. Without published error rates and a working appeal route, the system cannot show that it is fair, and refugees cannot show that it is not.",
 im:["Policy: publish the indicators behind each tier and regular estimates of exclusion errors.","Policy: create an appeal route that is independent of the classification team, with time limits.","Research: compare post-distribution monitoring with tier assignments, and track feedback volumes over time."],
 gaps:["The vulnerability indicators and their weights are not public.","No independent nutrition survey since April 2026 was found."]},
{id:"c",t:"Sanctions and the duty to prevent",q:"Using corporate-graph data on MEC and MEHL, how far do sanctions on Myanmar's military conglomerates reach their subsidiaries and trade partners, and does the ICJ's widened duty to prevent create obligations for states trading with them?",lens:"sanctions effectiveness, beneficial ownership, state responsibility",
 search:{tools:"Sayari entity, ownership and trade data; Tavily search",queries:["Myanma Economic Holdings (Sayari)","Myanmar Economic Corporation (Sayari)","first-level holdings of MEC and MEHL (Sayari)","MEC MEHL sanctions effectiveness trade partners"]},
 sum:"Both military conglomerates are sanctioned by six jurisdictions and own a wide spread of companies, from beer and gems to ports and mobile money. Open trade records show little of their business, and reporting shows the groups routing money through affiliates. The ruling's broader reading of the duty to prevent gives the question new legal weight.",
 ev:[["Sayari lists MEC and MEHL as state-owned and sanctioned by the US, UK, EU, Australia, Canada and Switzerland.",[22,23]],["Their first-level holdings include Dagon Brewery, Mytel Wallet, Hlaing Inland Terminal, Shwe Innwa Gems and coal and marble mines; most are flagged through their sanctioned parent rather than listed themselves.",[22,23]],["Sayari's trade data holds 24 shipment records for MEC and none for MEHL.",[22,23]],["The US also placed both conglomerates under export controls in 2021.",[51]],["Myanmar Now reports MEHL tried to move the proceeds of a ship sale through an affiliate, Ever Meter, and that the groups kept international ties despite sanctions.",[50]],["Commentators argue the ruling widens the duty to prevent, so that a breach no longer requires a finding of genocide.",[1]]],
 fi:["Sanctions coverage is broad among Western governments.","Most subsidiaries are caught only through ownership rules, which depend on ownership being visible.","Open trade data is thin, so absence of records is not evidence of absence of trade.","Affiliates and intermediaries are a documented route around sanctions."],
 an:"Corporate-graph data is good at showing who owns what and who is listed, and weak at showing money flows. The duty to prevent is about states using the influence they have; mapping which companies and counterparties connect to the conglomerates is a practical first step for asking which states have that influence.",
 im:["Research: extend the map to second-tier affiliates and named intermediaries, and test them against trade and shipping records.","Policy: designate affiliates that are shown to move conglomerate money, not only the parents.","Method: treat Sayari's trade coverage as a lower bound and say so."],
 gaps:["No budget evidence links conglomerate revenue to the 2017 operations.","Trade by non-Western partners is poorly covered in the data used here."]},
{id:"d",t:"Climate finance as aid replacement",q:"Can climate-adaptation finance and early-warning systems in Cox's Bazar offset falling humanitarian funding, and whose risks rise if they cannot?",lens:"loss and damage, landslide early warning, environmental justice",
 search:{tools:"Web search, Tavily search",queries:["Cox's Bazar Rohingya camps cyclone landslide monsoon 2026","Cox's Bazar climate adaptation finance Rohingya early warning","Rohingya livelihoods self-reliance 2026"]},
 sum:"The camps sit on steep, cleared hills that the 2026 monsoon hit hard. Development and climate money has funded resilient infrastructure before, and the 2026 plans lean on resilience and reforestation, but the money for shelter and site risk was only 40% covered in the worst month.",
 ev:[["About 810 mm of rain fell from 5 July 2026, a record; 286 weather incidents in six days affected 26,119 refugees.",[12]],["At least 18 Rohingya were killed in landslides, most of them children.",[14,13]],["UNHCR's shelter and site-risk funding was 40% covered in July.",[14]],["A 2020 World Bank grant of $350 million funded climate-resilient roads, lightning protection and disaster-resilient infrastructure for refugees and host communities.",[49]],["The 2026 Joint Response Plan cites large-scale reforestation, semi-permanent infrastructure and safer shelter materials.",[52]],["IOM's 2026 plan includes community-based climate adaptation alongside livelihoods.",[56]]],
 fi:["Climate exposure is rising as the humanitarian budget falls.","Development finance has paid for durable infrastructure before, so a funding path exists.","Bangladesh's policy of treating the camps as temporary limits long-term investment."],
 an:"Climate finance can pay for slopes, drainage and warning systems, but not for food or protection, so it can only partly replace humanitarian money. Its availability also depends on Bangladesh accepting more permanent investment in camps it regards as temporary.",
 im:["Policy: fund early warning and slope work as development spending that also benefits host communities.","Research: compare landslide incidents with where risk-reduction work was done."],
 gaps:["No current figure for climate finance flowing to the camps was found."]},
{id:"e",t:"Who is owed reparations",q:"How should reparations under the ICJ judgment be shared between Rohingya survivors and Bangladesh as an affected host state, and what evidence, including registry data, could support claims?",lens:"state responsibility, host-country costs, evidence and identity",
 search:{tools:"Web search, Tavily search",queries:["ICJ Myanmar genocide judgment reparations compensation","ICJ reparations phase Gambia Myanmar victims register","Bangladesh resources Rohingya cost"]},
 sum:"The court ordered Myanmar to repair the harm to the Rohingya, mainly by restoring what was lost and paying compensation only where that is impossible. How victims will be identified is left open, and early commentary warns that families unable to file in Myanmar could be left out. Bangladesh's costs as host do not appear in the remedies described so far.",
 ev:[["Reparation is owed to the Rohingya as a group and as individuals; restitution comes first and compensation covers only material damage not made good.",[46]],["Myanmar must report within two years on restitution and, where it is impossible, on compensation; the court will then decide.",[46]],["Commentators warn that families turned away when trying to file could be excluded again when compensation is assessed.",[47]],["Rights groups say reparations must be survivor-centred and inclusive, especially for women, children and survivors of sexual violence.",[48]],["Bangladesh's leader said in 2025 there was no scope to find more domestic resources for the refugees.",[55]],["The 2026 appeal is 26% below 2025.",[19]]],
 fi:["The process starts with Myanmar's own report, which gives the respondent control of the first record.","Identifying victims is the unresolved practical question.","Host-country costs are outside the remedies as described in the sources reviewed."],
 an:"The registry in Bangladesh is the obvious evidence base for claims, which ties this question to the biometrics one: whoever holds the victim list shapes who is compensated. An independent claims process, run with survivors and outside Myanmar's control, would reduce the risk of exclusion.",
 im:["Policy: build a survivor-led claims register before Myanmar's report is due.","Research: compare this with past claims processes for mass harm, and how they reached people abroad."],
 gaps:["The full reparations paragraphs of the judgment were not read in full here; read them before relying on this summary."]},
{id:"f",t:"Which future is realistic?",q:"Given the ICJ ruling, Arakan Army control of northern Rakhine and shrinking aid, which durable solution (return, local integration, resettlement or citizenship) is achievable within ten years, and what would each require of Myanmar, the Arakan Army, Bangladesh and donors?",lens:"durable solutions, statelessness, non-state armed groups, burden-sharing",
 search:{tools:"Web search, Tavily search; this page's scenario model",queries:["Arakan Army controls townships Rakhine Rohingya repatriation","Rohingya third country resettlement 2026","Rohingya boat departures Andaman Sea 2026","Rohingya citizenship 1982 law"]},
 sum:"Every durable solution is blocked by someone. Return needs both Myanmar and the Arakan Army; citizenship needs Myanmar's central government; resettlement places are far below need; and Bangladesh rules out integration. Without change, the scenario model points to more than 1.4 million people still in the camps by 2036.",
 ev:[["The Arakan Army holds 14 of Rakhine's 17 townships, including those most refugees would return to.",[28]],["About 400,000 Rohingya remain in Rakhine, most in Arakan Army areas.",[29]],["The Arakan Army cannot grant citizenship; that power stays with the central government.",[31]],["UNHCR counts 233,300 Rohingya in need of resettlement in 2026, against a global goal of 120,000 places for all nationalities.",[32,33]],["Of about 6,500 people who tried the sea crossing in 2025, one in seven went missing or died.",[35]],["Bangladesh treats the crisis as temporary, and refugees lack freedom of movement and livelihoods.",[54]],["In this page's model, the status quo leaves a median of 1.53 million people stateless in 2036; full compliance with restored citizenship brings that to about 660,000.",[]]],
 fi:["Return depends on two authorities who are fighting each other.","Citizenship is the condition that changes outcomes most in the model.","Resettlement can help individuals but cannot move the totals.","Without change, sea journeys remain the most likely way people leave."],
 an:"The most likely future is a long stay in Bangladesh with slowly worsening conditions. The ruling adds legal pressure on Myanmar but no means of enforcement; any real change probably needs a negotiated return that includes the Arakan Army and a citizenship guarantee from Naypyidaw.",
 im:["Policy: treat citizenship as the core condition of any return deal.","Policy: pair the camps' temporary status with rights to work and study, to reduce dangerous onward journeys.","Research: track Arakan Army statements and conduct against the conditions for safe return."],
 gaps:["The scenario model is illustrative, and its return rates have no precedent at this scale."]}
];
let cur="a";
const brief=r=>`ROLE: Academic research agent. Run a long multi-source investigation (target 10+ minutes). Cite every claim with date.

RESEARCH QUESTION
${r.q}

CONTEXT (as of 30 Nov 2026)
- ICJ, The Gambia v. Myanmar, 19 Nov 2026: genocide found 9–6; investigate and prosecute 13–2; reparations set in a later phase.
- Myanmar's president says it will not comply with "inappropriate" aspects.
- About 1.2 million Rohingya in Cox's Bazar and Bhasan Char; 150,000+ new arrivals since late 2024.
- 830,000+ records with biometrics sent to Myanmar (2018–21); refusing data processing can mean deregistration.
- WFP tiered rations since Apr 2026 ($12 / $10 / $7); 2026 appeal $710.5M, 26% below 2025.
- MEC and MEHL sanctioned in six jurisdictions (Sayari).

LENS: ${r.lens}

TOOLS
- Web and Tavily search for news, NGO and academic sources; read full pages before citing.
- Sayari for ownership, sanctions and trade links of any company named.

METHOD
1. Read the ICJ summary and the dissents first.
2. Primary sources: UNHCR data portal, JRP, WFP, HRW, Amnesty, peer-reviewed work.
3. Include Rohingya-led sources and voices.
4. Keep a contradiction log of figures that differ, with dates.
5. Separate findings, contested claims and inference.
6. Do-no-harm check: name nothing that could identify individual refugees.

DELIVERABLES
- 2–3 page synthesis with a gap statement.
- 3 sub-questions and a feasible capstone method.
- Table of 15+ sources with date, type and reliability.
- Data points for a dashboard, each with source and date.`;
const SECS=[["s-search","Search notes"],["s-sum","Summary"],["s-ev","Evidence"],["s-fi","Findings"],["s-gap","Gaps"],["s-an","Analysis"],["s-im","Implications"]];
const srcLinks=ix=>ix.length?ix.map(i=>`<a href="${esc(S[i][1])}">${esc(S[i][0])}</a>`).join(" · "):"This page's scenario model";
const wuR=r=>{const n=new Set(r.ev.flatMap(e=>e[1])).size;
 $("wunav").innerHTML=SECS.map(([id,t])=>`<button type="button" data-to="${id}">${t}</button>`).join("");
 $("wu").innerHTML=`<div class="wuhead"><h3>${esc(r.q)}</h3><p class="note" style="margin:6px 0 0">Lens: ${esc(r.lens)}</p></div>
<section id="s-search"><h4>Search notes</h4><div class="slog"><div><b>${r.search.queries.length}</b><span>searches</span></div><div><b>${n}</b><span>sources cited</span></div><div><b>${r.ev.length}</b><span>pieces of evidence</span></div><div><b>${r.fi.length}</b><span>findings</span></div></div><p class="qlist" style="margin:0 0 6px">Tools: ${esc(r.search.tools)}</p><p class="qlist" style="margin:0">Searches: ${r.search.queries.map(x=>`<code>${esc(x)}</code>`).join(" · ")}</p></section>
<div class="wugrid"><div>
<section id="s-sum"><h4>Summary</h4><p class="sum" style="margin:0">${esc(r.sum)}</p></section>
<section id="s-ev"><h4>Evidence</h4><ul>${r.ev.map(([t,ix])=>`<li>${esc(t)}<br><span class="src">${srcLinks(ix)}</span></li>`).join("")}</ul></section>
</div><aside>
<section id="s-fi"><h4>Findings</h4><ol>${r.fi.map(t=>`<li>${esc(t)}</li>`).join("")}</ol></section>
<section id="s-gap"><h4>Gaps</h4><ul>${r.gaps.map(t=>`<li>${esc(t)}</li>`).join("")}</ul></section>
</aside></div>
<div class="wugrid2">
<section id="s-an" class="interp"><h4>Analysis</h4><p style="margin:0">${esc(r.an)}</p><p class="note" style="margin:6px 0 0">This project's interpretation of the evidence above.</p></section>
<section id="s-im" class="interp"><h4>Implications</h4><ul>${r.im.map(t=>`<li>${esc(t)}</li>`).join("")}</ul></section>
</div>`};
$("wunav").addEventListener("click",e=>{const b=e.target.closest("[data-to]");if(b)$(b.dataset.to).scrollIntoView({behavior:RED?"auto":"smooth",block:"start"})});
const wuText=r=>[r.q,"","Lens: "+r.lens,"","SEARCH NOTES","Tools: "+r.search.tools,"Searches: "+r.search.queries.join("; "),"","SUMMARY",r.sum,"","EVIDENCE",...r.ev.map(([t,ix])=>"- "+t+(ix.length?" ["+ix.map(i=>S[i][0]+" "+S[i][1]).join("; ")+"]":" [scenario model]")),"","FINDINGS",...r.fi.map((t,i)=>`${i+1}. ${t}`),"","ANALYSIS (project interpretation)",r.an,"","IMPLICATIONS",...r.im.map(t=>"- "+t),"","GAPS",...r.gaps.map(t=>"- "+t)].join("\n");
const QSLUG={a:"biometrics",b:"rations",c:"sanctions",d:"climate",e:"reparations",f:"futures"};
const rqR=()=>{const r=RQ.find(x=>x.id===cur);$("rqs").innerHTML=RQ.map(x=>`<a role="listitem" class="qcard" href="#${QSLUG[x.id]}" aria-current="${x.id===cur}"><b>${esc(x.t)}</b><span>${x.rec?"Recommended · ":""}${x.ev.length} pieces of evidence</span></a>`).join("");wuR(r);$("brief").textContent=brief(r)};
rqR();
const copyBtn=(id,get,label)=>$(id).addEventListener("click",()=>{const b=$(id);navigator.clipboard.writeText(get()).then(()=>b.textContent="Copied",()=>b.textContent="Select the text to copy");setTimeout(()=>b.textContent=label,2000)});
copyBtn("copy",()=>$("brief").textContent,"Copy prompt");copyBtn("copyWU",()=>wuText(RQ.find(x=>x.id===cur)),"Copy write-up");
$("tool").innerHTML=[["A currency gate","The ruling is 11 days old. Make the agent date every fact and flag anything newer than its training."],["A do-no-harm screen","For a genocide-surviving population, ask what could go wrong if the research is published: identifiable data, camp locations, sources at risk."],["An affected-voices check","Most material comes from agencies and courts. Require a share of Rohingya-led sources."],["A dissent pass","Six of fifteen judges dissented. Ask for the strongest opposing reading."],["A contradiction log","Population, learning-centre and funding figures disagree across sources."],["A dashboard handoff","End with data points plus source and date, so research flows into the build."]].map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td></tr>`).join("");
$("tools").innerHTML=[["Web search","Broad coverage of the judgment, rations, climate and education","Snippets only; some pages would not load"],["Tavily","The Myanmar government's rejection and nationalist protests from the past week; full-page reads","Returned an unrelated company record for 'ICJ'; needs filtering"],["Sayari","Sanctions status and first-level holdings of MEC and MEHL, with record links","Ownership and sanctions, not budgets or intent; holdings lists are long and need sampling"]].map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("");
$("srcs").innerHTML=S.map(([t,u])=>`<li><a href="${esc(u)}">${esc(t)}</a></li>`).join("");

/* future pathways */
const FP0={icj:false,aa:false,cit:false,work:false,fund:65,res:2000};
const PRE={"Status quo":{...FP0},"ICJ complied in full":{icj:true,aa:true,cit:true,work:false,fund:100,res:2000},"Return without citizenship":{icj:true,aa:true,cit:false,work:false,fund:65,res:2000},"Shared responsibility":{icj:false,aa:false,cit:false,work:true,fund:100,res:20000},"Severe funding shortfall":{icj:false,aa:false,cit:false,work:false,fund:35,res:0}};
let fp={...FP0},fpPre="Status quo";
const C={bd:"var(--blue)",ret:"var(--green)",rs:"var(--hl)",sea:"var(--grey)",dead:"var(--red)"};
const NAMES={bd:"In Bangladesh",ret:"Returned to Rakhine",rs:"Resettled abroad",sea:"Left by sea, alive",dead:"Dead or missing at sea"};
const model=p=>{let bd=1202034,ret=0,rs=0,sea=0,dead=0,retCit=0;const out=[];
 const both=p.icj&&p.aa,one=p.icj!==p.aa;
 for(let y=0;y<=10;y++){out.push({y:2026+y,bd,ret,rs,sea,dead});if(y===10)break;
  const births=Math.round(bd*0.027);
  let r=0;if(both)r=Math.min(bd*(p.cit?0.14:0.05),y<3?60000:150000);else if(one)r=y>=2?Math.min(5000,bd*0.005):0;
  const rr=Math.min(p.res,bd*0.03);
  let press=1+(65-p.fund)/100*1.6-(p.work?0.45:0)-(both?0.3:0);press=Math.max(0.2,press);
  const dep=Math.round(6500*press),dd=Math.round(dep/7);
  bd=Math.max(0,bd+births-r-rr-dep);ret+=r;if(p.cit)retCit+=r;rs+=rr;sea+=dep-dd;dead+=dd;
 }
 const last=out[10];last.stateless=Math.round(last.bd+(last.ret-(p.cit?last.ret:0))+last.sea);last.depYr=Math.round(6500*Math.max(0.2,1+(65-p.fund)/100*1.6-(p.work?0.45:0)-(both?0.3:0)));
 return out};
const fmt=n=>n>=1e6?(n/1e6).toFixed(2)+"M":n>=1e4?Math.round(n/1e3)+"k":n.toLocaleString("en-US");
const fpSvg=document.createElementNS("http://www.w3.org/2000/svg","svg");$("fpfig").appendChild(fpSvg);
let fpData=model(fp);
const drawFP=()=>{const s=fpSvg,W=s.clientWidth,H=s.clientHeight;if(!W)return;const nar=W<520,Lm=nar?40:52,R=nar?18:28,T=14,B=28;const d=fpData;const max=Math.max(...d.map(o=>o.bd+o.ret+o.rs+o.sea+o.dead))*1.04;
 const x=i=>Lm+i/10*(W-Lm-R),y=v=>T+(1-v/max)*(H-T-B);let g="";
 const step=max>2e6?500000:250000;for(let v=0;v<=max;v+=step)g+=`<line x1="${Lm}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${Lm-6}" y="${y(v)+4}" text-anchor="end">${v?(v/1e6).toFixed(v%1e6?2:0).replace(/\.?0+$/,"")+"M":"0"}</text>`;
 d.forEach((o,i)=>{if(!nar||i%2===0)g+=`<text x="${x(i)}" y="${H-6}" text-anchor="middle">${nar?"’"+String(o.y).slice(2):o.y}</text>`});
 const keys=["bd","ret","rs","sea","dead"];let base=d.map(()=>0);
 keys.forEach(k=>{const top=d.map((o,i)=>base[i]+o[k]);const pts=top.map((v,i)=>`${x(i)},${y(v)}`).join(" ")+" "+base.map((v,i)=>`${x(i)},${y(v)}`).reverse().join(" ");
  g+=`<polygon points="${pts}" fill="${C[k]}" fill-opacity="${k==="bd"?0.8:0.9}" stroke="var(--bg)" stroke-width="1"/>`;base=top});
 s.innerHTML=g};
const fpRO=new ResizeObserver(drawFP);fpRO.observe(fpSvg);
$("fpleg").innerHTML=Object.keys(NAMES).map(k=>`<span><i style="background:${C[k]}"></i>${NAMES[k]}</span>`).join("");
const fpSync=()=>{["icj","aa","cit","work"].forEach(k=>$("c_"+k).checked=fp[k]);$("c_fund").value=fp.fund;$("c_res").value=fp.res};
const fpRender=()=>{$("o_fund").textContent=fp.fund+"%";$("o_res").textContent=fp.res.toLocaleString("en-US");
 $("presets").innerHTML=Object.keys(PRE).map(k=>`<button type="button" class="chip" data-p="${esc(k)}" aria-pressed="${k===fpPre}">${esc(k)}</button>`).join("");
 fpData=model(fp);const e=fpData[10];
 $("outs").innerHTML=[[fmt(e.bd),"still in Bangladesh, 2036"],[fmt(e.ret),"returned to Rakhine"],[fmt(e.stateless),"still stateless"],[fmt(e.dead),"dead or missing at sea"]].map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join("");
 drawFP()};
(document.querySelector(".ctrl")||document.createElement("div")).addEventListener("input",e=>{const t=e.target;if(!t.id||!t.id.startsWith("c_"))return;const k=t.id.slice(2);fp[k]=t.type==="checkbox"?t.checked:+t.value;fpPre="";fpRender()});
$("presets").addEventListener("click",e=>{const b=e.target.closest("[data-p]");if(!b)return;fpPre=b.dataset.p;fp={...PRE[fpPre]};fpSync();fpRender()});
fpSync();fpRender();

/* monte carlo */
const rngOf=seed=>{let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const U=(r,a,b)=>a+(b-a)*r();
const VARY=[["Birth rate","2.5% to 2.9% a year","Sources give 30,000–35,000 births a year"],["Sea departures at today's funding","4,500 to 8,500 a year","2025 saw about 6,500"],["Death rate at sea","1 in 10 to 1 in 5","2025 was about 1 in 7"],["Return pace with citizenship","8% to 18% of camp a year","No precedent at this scale"],["Return pace without citizenship","2% to 8% of camp a year","Many refuse return without rights"],["Chance a year's returns halt","5% to 30% each year","Fighting between the army and the Arakan Army"],["Resettlement delivered","50% to 100% of places pledged","Quotas often fall short"],["Funding delivered","80% to 110% of the preset level","Appeals are rarely met in full"]];
$("mcTable").innerHTML=VARY.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("");
const sim=(p,r)=>{const g=U(r,.025,.029),sb=U(r,4500,8500),mo=U(r,.1,.2),rc=p.cit?U(r,.08,.18):U(r,.02,.08),ph=U(r,.05,.3),rsd=U(r,.5,1),fund=p.fund*U(r,.8,1.1);
 let bd=1202034,ret=0,sea=0,dead=0;const both=p.icj&&p.aa,one=p.icj!==p.aa;const ser=[];
 for(let y=0;y<=10;y++){const st=Math.round(bd+(p.cit?0:ret)+sea);ser.push({bd,ret,dead,stateless:st});if(y===10)break;
  const births=bd*g;let rt=0;if(both){if(r()>ph)rt=Math.min(bd*rc,y<3?60000:Infinity)}else if(one&&y>=2&&r()>ph)rt=Math.min(5000,bd*.005);
  const rr=Math.min(p.res*rsd,bd*.03);let press=Math.max(.2,1+(65-fund)/100*1.6-(p.work?.45:0)-(both?.3:0));const dep=sb*press,dd=dep*mo;
  bd=Math.max(0,bd+births-rt-rr-dep);ret+=rt;sea+=dep-dd;dead+=dd}
 return ser};
const q=(a,f)=>{const i=(a.length-1)*f,lo=Math.floor(i),hi=Math.ceil(i);return a[lo]+(a[hi]-a[lo])*(i-lo)};
let MC=null,mcSel="Status quo";
const runMC=()=>{const n=+$("mcRuns").value,t0=performance.now();const res={};
 Object.entries(PRE).forEach(([k,p],pi)=>{const r=rngOf(20261119+pi*7919);const runs=[];for(let i=0;i<n;i++)runs.push(sim(p,r));
  const out={runs:{},years:{}};["stateless","bd","ret","dead"].forEach(m=>{out.runs[m]=runs.map(s=>s[10][m]);const srt=[...out.runs[m]].sort((a,b)=>a-b);out[m]={p10:q(srt,.1),p25:q(srt,.25),p50:q(srt,.5),p75:q(srt,.75),p90:q(srt,.9)};
   out.years[m]=[...Array(11)].map((_,y)=>{const v=runs.map(s=>s[y][m]).sort((a,b)=>a-b);return{p10:q(v,.1),p25:q(v,.25),p50:q(v,.5),p75:q(v,.75),p90:q(v,.9)}})});
  out.pStateless1M=runs.filter(s=>s[10].stateless<1e6).length/n;out.pDead10k=runs.filter(s=>s[10].dead>1e4).length/n;out.pHalfHome=runs.filter(s=>s[10].ret>=6e5).length/n;res[k]=out});
 MC=res;$("mcInfo").textContent=`Based on ${n.toLocaleString("en-US")} model runs per scenario`;drawMC()};
const MN={stateless:"Still stateless in 2036",bd:"Still in Bangladesh in 2036",ret:"Returned to Rakhine by 2036",dead:"Dead or missing at sea by 2036"};
const MCOL={stateless:"var(--blue)",bd:"var(--blue)",ret:"var(--green)",dead:"var(--red)"};
const nice=v=>{const e=Math.pow(10,Math.floor(Math.log10(v)));const m=v/e;return(m<=1.5?1.5:m<=2?2:m<=2.5?2.5:m<=5?5:10)*e};
const drawMC=()=>{if(!MC)return;const m=$("mcMetric").value;$("mcTitle").textContent=MN[m];
 const mx=nice(Math.max(...Object.values(MC).map(o=>o[m].p90*1.05),1));const pc=v=>Math.max(0,Math.min(100,v/mx*100));
 $("mcDist").innerHTML=Object.keys(MC).map(k=>{const o=MC[k],st=o[m];const dots=o.runs[m].filter((_,i)=>i%Math.max(1,Math.floor(o.runs[m].length/60))===0).slice(0,60).map((v,i)=>`<i style="left:calc(${pc(v)}% - 2px);top:${4+((i*37)%9)}px;background:${MCOL[m]}"></i>`).join("");
  return `<button type="button" class="drow" data-k="${esc(k)}" aria-pressed="${k===mcSel}"><span class="dl">${esc(k)}<small>${fmt(Math.round(st.p10))} – ${fmt(Math.round(st.p90))}</small></span><span class="track">${dots}<span class="b80" style="left:${pc(st.p10)}%;width:${pc(st.p90)-pc(st.p10)}%;top:34px;height:6px"></span><span class="b50" style="left:${pc(st.p25)}%;width:${Math.max(.6,pc(st.p75)-pc(st.p25))}%;top:18px;height:14px"></span><span class="med" style="left:calc(${pc(st.p50)}% - 1.5px);top:14px;height:22px"></span></span><span class="dv">${fmt(Math.round(st.p50))}</span></button>`}).join("");
 $("mcAxis").innerHTML=`<span></span><div><span>0</span><span>${fmt(mx/2)}</span><span>${fmt(mx)}</span></div><span style="text-align:right">median</span>`;
 const o=MC[mcSel];$("mcFanT").textContent=`${mcSel}: year by year`;
 $("mcProbs").innerHTML=[["Under 1 million still stateless in 2036",o.pStateless1M],["At least 600,000 back in Rakhine",o.pHalfHome],["More than 10,000 lost at sea",o.pDead10k]].map(([l,v])=>`<div class="prob"><span>${l}</span><b>${Math.round(v*100)}%</b><div class="m"><i style="width:${v*100}%"></i></div></div>`).join("")+`<p class="note" style="margin:4px 0 0">Share of model runs for ${esc(mcSel)}.</p>`;
 drawFan()};
const fanSvg=document.createElementNS("http://www.w3.org/2000/svg","svg");$("mcFan").appendChild(fanSvg);
const drawFan=()=>{if(!MC)return;const s=fanSvg,W=s.clientWidth,H=s.clientHeight;if(!W)return;const m=$("mcMetric").value,yrs=MC[mcSel].years[m];const nar=W<480,Lm=nar?50:62,R=24,T=14,B=26;
 const mx=nice(Math.max(1,...Object.values(MC).map(o=>Math.max(...o.years[m].map(v=>v.p90))))*1.05);const x=i=>Lm+i/10*(W-Lm-R),y=v=>T+(1-v/mx)*(H-T-B);let g="";
 [0,.5,1].forEach(f=>g+=`<line x1="${Lm}" x2="${W-R}" y1="${y(mx*f)}" y2="${y(mx*f)}" stroke="var(--line)"/><text x="${Lm-6}" y="${y(mx*f)+4}" text-anchor="end">${fmt(mx*f)}</text>`);
 [0,2,4,6,8,10].forEach(i=>g+=`<text x="${x(i)}" y="${H-6}" text-anchor="middle">${nar?"’"+String(2026+i).slice(2):2026+i}</text>`);
 const band=(a,b,op)=>`<polygon points="${yrs.map((v,i)=>`${x(i)},${y(v[a])}`).join(" ")} ${yrs.map((v,i)=>`${x(i)},${y(v[b])}`).reverse().join(" ")}" fill="${MCOL[m]}" fill-opacity="${op}"/>`;
 g+=band("p90","p10",.22)+band("p75","p25",.45);
 g+=`<polyline points="${yrs.map((v,i)=>`${x(i)},${y(v.p50)}`).join(" ")}" fill="none" stroke="var(--hl)" stroke-width="3"/>`;
 g+=`<text x="${x(10)-4}" y="${y(yrs[10].p50)-10}" text-anchor="end">${fmt(Math.round(yrs[10].p50))}</text>`;
 s.innerHTML=g};
const fanRO=new ResizeObserver(drawFan);fanRO.observe(fanSvg);
$("mcGo").addEventListener("click",runMC);$("mcMetric").addEventListener("change",drawMC);$("mcRuns").addEventListener("change",runMC);
$("mcDist").addEventListener("click",e=>{const b=e.target.closest(".drow");if(b){mcSel=b.dataset.k;drawMC()}});
const TABS=[["build","t_build","fpBuild"],["mc","t_mc","fpMC"],["map","t_map","fpMap"]];
const fpTab=t=>{TABS.forEach(([k,b,p])=>{$(b).setAttribute("aria-selected",k===t);$(p).hidden=k!==t});if(t==="mc"){if(!MC)runMC();requestAnimationFrame(drawFan)}if(t==="build")requestAnimationFrame(drawFP);if(t==="map")mapShow();else mapHide()};
TABS.forEach(([k,b])=>$(b).addEventListener("click",()=>fpTab(k)));
($("t_build").parentElement||document.createElement("div")).addEventListener("keydown",e=>{if(e.key!=="ArrowRight"&&e.key!=="ArrowLeft")return;const i=TABS.findIndex(([k,b])=>$(b).getAttribute("aria-selected")==="true");const n=(i+(e.key==="ArrowRight"?1:2))%3;fpTab(TABS[n][0]);$(TABS[n][1]).focus()});

/* satellite map (Leaflet + Esri imagery) */
const CAMPS=[["Kutupalong–Balukhali",21.215,92.150,.122],["",21.228,92.162,.107],["",21.200,92.140,.107],["",21.205,92.165,.107],["",21.188,92.155,.1],["Camp 1E",21.232,92.140,.045],["",21.180,92.170,.087],["Camp 15",21.168,92.148,.0565],["",21.195,92.128,.0715],["Camp 21",21.115,92.155,.025],["Camp 22",21.080,92.190,.025],["Camp 23",21.040,92.140,.02],["Camp 24",21.030,92.236,.04],["Camp 25",21.010,92.242,.02],["Camp 26 Nayapara",20.980,92.252,.0466],["Camp 27",20.955,92.262,.0204]];
const CW=CAMPS.reduce((a,c)=>a+c[3],0);
const CRAD=c=>Math.sqrt(c[3]*1000*4.62e-6/Math.PI)*1.18;
const ROUTES={ret:[[21.20,92.155],[21.12,92.235],[21.04,92.30],[20.90,92.40],[20.86,92.50]],rs:[[21.20,92.15],[21.33,92.06],[21.445,91.97]],sea:[[21.03,92.15],[20.98,92.10],[20.86,92.00],[20.72,91.90]]};
const fmtK=n=>n>=1e6?(n/1e6).toFixed(2)+"M":n>=1e3?Math.round(n/1e3)+"k":String(Math.round(n));
const RED=matchMedia("(prefers-reduced-motion: reduce)").matches;
let mPre="Status quo",mYear=2026,mData=model(PRE[mPre]),playing=false;
const LY={flows:true,cols:true,labels:true};
const flowsAt=y=>{const i=Math.min(9,y-2026);const a=mData[i],b=mData[i+1];return{ret:b.ret-a.ret,rs:b.rs-a.rs,sea:(b.sea-a.sea)+(b.dead-a.dead),dead:b.dead-a.dead}};
const SAT={state:"loading",map:null,grp:null,fitted:false};const SATC=[21.10,92.20],SATZ=11;
const satFit=()=>{const m=SAT.map;if(!m)return;m.invalidateSize();const el=$("sat");if(el.clientWidth>0&&el.clientHeight>0){m.setView(SATC,SATZ,{animate:false});SAT.fitted=true}};
const ESRI="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",ESRIREF="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}";
const satFail=why=>{SAT.state="fail";$("satMsg").hidden=false;if(why)$("satWhy").textContent=why};
const satInit=()=>{try{const L=window.L;const m=L.map("sat",{zoomControl:true,scrollWheelZoom:false,attributionControl:true}).setView(SATC,SATZ);SAT.map=m;satFit();
  const t=L.tileLayer(ESRI,{maxZoom:18,attribution:"Imagery © Esri, Maxar, Earthstar Geographics, and the GIS user community"}).addTo(m);L.tileLayer(ESRIREF,{maxZoom:18,opacity:.9}).addTo(m);
  let got=false;t.on("tileload",()=>{if(!got){got=true;SAT.state="ok";$("satMsg").hidden=true;if(!SAT.fitted)satFit()}});
  setTimeout(()=>{if(!got)satFail()},8000);
  SAT.map=m;SAT.grp=L.layerGroup().addTo(m);
  L.marker([22.37,91.40],{icon:L.divIcon({className:"",html:'<div class="pilelbl">Bhasan Char · ~35,000 · relocation halted</div>',iconSize:[260,16],iconAnchor:[0,8]})}).addTo(m);
  satUpdate()}catch(err){satFail("The map could not start in this browser. The figures beside it still update.")}};
const cssReady=()=>{const t=document.createElement("div");t.className="leaflet-pane";t.style.cssText="visibility:hidden";document.body.appendChild(t);const ok=getComputedStyle(t).position==="absolute";t.remove();return ok};
const loadSat=()=>{if(!ON("sat"))return;
 const go=()=>{if(window.L&&cssReady())satInit();else satFail()};
 if(window.L&&cssReady()){satInit();return}
 let need=0,done=0,bad=false;const fin=()=>{if(++done===need&&!bad)go()};
 if(!cssReady()){need++;const css=document.createElement("link");css.rel="stylesheet";css.href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css";css.onload=fin;css.onerror=()=>{bad=true;satFail()};document.head.appendChild(css)}
 if(!window.L){need++;const sc=document.createElement("script");sc.src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";sc.onload=fin;sc.onerror=()=>{bad=true;satFail()};document.head.appendChild(sc)}
 if(!need)go()};
function satUpdate(){if(!SAT.map||!SAT.grp||!window.L)return;const L=window.L,g=SAT.grp;g.clearLayers();const cur=mData[mYear-2026],fl=flowsAt(mYear),peak=Math.max(...mData.map(d=>d.bd));
 if(LY.cols)CAMPS.forEach(c=>{const pop=cur.bd*c[3]/CW,f=pop/(peak*c[3]/CW||1);L.circle([c[1],c[2]],{radius:CRAD(c)*111000,color:"#ffe14a",weight:1,opacity:.8,fillColor:"#ffe14a",fillOpacity:.08+.32*f}).bindTooltip(`${esc(c[0]||"Kutupalong–Balukhali area")}: ${fmtK(pop)} (modelled)`,{className:"rtip"}).addTo(g)});
 if(LY.labels){const uk=CAMPS.slice(0,9).reduce((t,c)=>t+c[3],0)/CW;[["Ukhiya camps (1–20)",cur.bd*uk,21.205,92.11],["Teknaf camps (21–27)",cur.bd*(1-uk),21.02,92.12]].forEach(([t,v,la,lo])=>L.marker([la,lo],{icon:L.divIcon({className:"",html:`<div class="pilelbl" style="color:#ffe14a;text-align:right">${esc(t)} ${fmtK(v)}</div>`,iconSize:[220,16],iconAnchor:[220,8]})}).addTo(g))}
 if(LY.flows){const UNIT=5000;const route=(ll,v,col,lab)=>{if(v<=0){L.polyline(ll,{color:col,weight:1.5,opacity:.4,dashArray:"3 6"}).addTo(g);return}const w=Math.max(3,Math.min(34,Math.sqrt(v)/11));
   L.polyline(ll,{color:col,weight:w,opacity:.38,lineCap:"round",lineJoin:"round"}).addTo(g);L.polyline(ll,{color:"#ffffff",weight:2,opacity:.85,className:RED?"":"flowline"}).addTo(g);
   const mid=ll[Math.floor(ll.length/2)];L.tooltip({permanent:true,direction:"right",className:"rtip",offset:[w/2+4,0]}).setLatLng(mid).setContent(`${fmtK(v)} ${lab}`).addTo(g)};
  route(ROUTES.sea,fl.sea,"#b9c4ef","by sea");route(ROUTES.rs,fl.rs,"#ffe14a","resettled");route(ROUTES.ret,fl.ret,"#86f2bd","→ Rakhine");
  const pile=(la,lo,parts,title)=>{const total=parts.reduce((t,q)=>t+q[0],0);if(total<UNIT)return;let dots="",i=0;parts.forEach(([v,col])=>{for(let j=0;j<Math.floor(v/UNIT)&&i<400;j++,i++)dots+=`<i style="background:${col}"></i>`});const rows=Math.ceil(i/10);
   L.marker([la,lo],{icon:L.divIcon({className:"",html:`<div class="pilelbl">${esc(title)} ${fmtK(total)}</div><div class="pile">${dots}</div>`,iconSize:[160,rows*6+18],iconAnchor:[0,rows*6+18]})}).addTo(g)};
  pile(20.86,92.53,[[cur.ret,"#86f2bd"]],"Returned");pile(20.74,91.92,[[cur.sea,"#b9c4ef"],[cur.dead,"#ff7a85"]],"Left by sea");pile(21.46,91.985,[[cur.rs,"#ffe14a"]],"Resettled abroad")}}
const mapStats=()=>{satUpdate();const c=mData[mYear-2026],fl=flowsAt(mYear);$("mapYr").textContent=mYear;$("mapYear").value=mYear;
 $("mapStats").innerHTML=[["#bfe0ff","In Bangladesh camps",c.bd],["#86f2bd","Returned to Rakhine",c.ret],["#ffe14a","Resettled abroad",c.rs],["#b9c4ef","Left by sea, alive",c.sea],["#ff7a85","Dead or missing at sea",c.dead]].map(([col,l,v])=>`<div class="mstat"><span class="dot" style="background:${col}"></span><span>${l}</span><b>${fmtK(v)}</b></div>`).join("")+`<p class="note" style="margin:8px 0 0">Ribbon width shows how many people take each route ${mYear<2036?`in ${mYear}–${mYear+1}`:"in the final year"}: ${fmtK(fl.ret)} returning across the Naf, ${fmtK(fl.rs)} resettled via Cox's Bazar, ${fmtK(fl.sea)} leaving by sea. Dots collect where people end up: <b style="color:var(--ink)">one dot = 5,000 people</b>; coral dots are those lost at sea.</p>`};
const setYear=y=>{mYear=y;mapStats()};
$("mapPre").innerHTML=Object.keys(PRE).map(k=>`<option>${esc(k)}</option>`).join("");
$("mapPre").addEventListener("change",e=>{mPre=e.target.value;mData=model(PRE[mPre]);mapStats()});
let playT=0;const stopPlay=()=>{playing=false;clearInterval(playT);$("mapPlay").textContent="Show change over time"};
$("mapPlay").addEventListener("click",()=>{if(playing){stopPlay();return}playing=true;$("mapPlay").textContent="Pause";if(mYear>=2036)setYear(2026);playT=setInterval(()=>{if(mYear<2036)setYear(mYear+1);else stopPlay()},1300)});
$("mapYear").addEventListener("input",e=>{stopPlay();setYear(+e.target.value)});
const LAYERS=[["flows","Routes and arrivals"],["cols","Camp areas"],["labels","Labels"]];
const layerR=()=>{$("mapLayers").innerHTML=LAYERS.map(([k,t])=>`<button type="button" class="chip" data-ly="${k}" aria-pressed="${LY[k]}">${t}</button>`).join("")};
$("mapLayers").addEventListener("click",e=>{const b=e.target.closest("[data-ly]");if(!b)return;LY[b.dataset.ly]=!LY[b.dataset.ly];layerR();satUpdate()});
$("mapReset").addEventListener("click",()=>satFit());
addEventListener("resize",()=>{if(SAT.map&&!$("fpMap").hidden)SAT.map.invalidateSize()});
function mapShow(){requestAnimationFrame(()=>{if(SAT.map){if(SAT.fitted)SAT.map.invalidateSize();else satFit()}mapStats()})}
function mapHide(){stopPlay()}
layerR();loadSat();


const PATHS=[
{t:"Return to Rakhine",lk:1,ev:"The ICJ ordered safe, voluntary and dignified return. Myanmar cleared 180,000 names in 2025.",bl:"Myanmar rejects the ruling, and the Arakan Army now holds 14 of 17 townships. About 400,000 Rohingya still in Rakhine face alleged abuses there.",s:[28,29,8]},
{t:"Stay in Bangladesh camps",lk:5,ev:"1,202,034 registered, 52% children, with 30,000 to 35,000 births a year. About 35,000 live on Bhasan Char, where relocation is now halted.",bl:"No right to work, falling aid, and a 2026 appeal 26% below 2025.",s:[37,40,19,39]},
{t:"Rights in Bangladesh",lk:1,ev:"A first refugee-led school was approved in October 2026.",bl:"Policy is built to prevent long-term integration: no Bangla curriculum, no legal work.",s:[17]},
{t:"Resettlement abroad",lk:1,ev:"UNHCR counts 233,300 Rohingya in need of resettlement in 2026.",bl:"The global goal is 120,000 places for all nationalities, and in 2024 fewer than 5% of refugees in need were resettled.",s:[32,33]},
{t:"Onward journeys by sea",lk:4,ev:"About 6,500 tried in 2025; nearly 900 went missing or died, the deadliest year on record.",bl:"More than 2,800 had already set out by mid-April 2026, and 500+ were feared dead in July.",s:[34,35,36]},
{t:"No longer stateless",lk:1,ev:"The National Unity Government endorsed the judgment.",bl:"The 1982 law left most Rohingya without citizenship. The Arakan Army cannot grant it; only the central government can.",s:[31,5]}
];
$("paths").innerHTML=PATHS.map(p=>`<div class="pc"><h3>${esc(p.t)}</h3><div class="pips" aria-label="Likelihood in five years: ${p.lk} of 5">${[1,2,3,4,5].map(i=>`<i class="${i<=p.lk?"on":""}"></i>`).join("")}<span>&nbsp;${["","very low","low","medium","likely","near-certain"][p.lk]}</span></div><p>${esc(p.ev)}</p><p class="blk">${esc(p.bl)}</p><p class="src">${p.s.map(i=>`<a href="${esc(S[i][1])}">${esc(S[i][0].split(",")[0])}</a>`).join(" · ")}</p></div>`).join("")+`<p class="note" style="grid-column:1/-1;margin:0">Likelihood over the next five years is this project's judgment from the evidence shown, not a source's estimate.</p>`;

chips();run();


/* per-page */
const PAGE=document.body.dataset.page;
if(PAGE==="research"){const q=()=>{const h=location.hash.slice(1);const id=Object.keys(QSLUG).find(k=>QSLUG[k]===h);if(id&&id!==cur){cur=id;rqR();$("wu").scrollIntoView({block:"start"})}};addEventListener("hashchange",q);q()}
if(PAGE==="future-pathways"){const h=location.hash.slice(1);if(h==="map")fpTab("map");if(h==="range")fpTab("mc")}
}
