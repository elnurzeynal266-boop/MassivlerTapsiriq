let sebet = [];
console.log("Başlanğıc səbət:", sebet, "Length:", sebet.length);

// 1. Sona "çörək" və "süd" əlavə et
sebet.push("çörək", "süd");
console.log("Sona əlavədən sonra:", sebet, "Length:", sebet.length);

// 2. Əvvələ "yumurta" əlavə et
sebet.unshift("yumurta");
console.log("Əvvələ əlavədən sonra:", sebet, "Length:", sebet.length);

// 3. Sonuncu məhsulu sil və silinəni ayrıca çap et
let silinenSon = sebet.pop();
console.log("Silinən son məhsul:", silinenSon);
console.log("Sonuncu silindikdən sonra:", sebet, "Length:", sebet.length);

// 4. Birinci məhsulu sil
let silinenBirinci = sebet.shift();
console.log("Silinən birinci məhsul:", silinenBirinci);
console.log("Yekun səbət:", sebet, "Length:", sebet.length);
let satislar = [120, 45, 300, 80, 150];

// 1. reduce ilə ümumi satış məbləğini hesabla
let umumiCem = satislar.reduce((total, mebleg) => total + mebleg, 0);
console.log("Ümumi satış məbləği:", umumiCem);

// 2. reduce ilə ən böyük satışı tap (Math.max istifadə etmədən)
let enBoyukSatis = satislar.reduce((max, mebleg) => {
    return mebleg > max ? mebleg : max;
}, satislar[0]);
console.log("Ən böyük satış:", enBoyukSatis);

// 3. Kombinasiya: 100-dən böyük satışların cəmini tək zəncirlə (filter().reduce()) hesabla
let yuksekSatislarCemi = satislar
    .filter(mebleg => mebleg > 100)
    .reduce((total, mebleg) => total + mebleg, 0);

console.log("100-dən böyük satışların cəmi:", yuksekSatislarCemi);






function toggleResult(elementId, text) {
    let box = document.getElementById(elementId);
    if (box.style.display === "block" && box.innerText === text) {
        box.style.display = "none";
    } else {
        box.innerText = text;
        box.style.display = "block";
    }
}

// TAPŞIRIQ 1
function showTask1() {
    let output = [];
    let sebet = [];
    
    sebet.push("çörək", "süd");
    output.push(`Sona əlavə: [${sebet.join(', ')}] | length: ${sebet.length}`);
    
    sebet.unshift("yumurta");
    output.push(`Əvvələ əlavə: [${sebet.join(', ')}] | length: ${sebet.length}`);
    
    let silinenSon = sebet.pop();
    output.push(`Silinən sonuncu: ${silinenSon}`);
    output.push(`Silinmədən sonra: [${sebet.join(', ')}] | length: ${sebet.length}`);
    
    sebet.shift();
    output.push(`Birinci silindi: [${sebet.join(', ')}] | length: ${sebet.length}`);
    
    toggleResult("res1", output.join("\n"));
   
}
// TAPŞIRIQ 2 
function showTask2() {
    let reqemler = [4, 9, 15, 9, 27, 9, 31];
    let output = [];
    
    output.push(`15 massivdə varmı?: ${reqemler.includes(15)}`);
    output.push(`100 massivdə varmı?: ${reqemler.includes(100)}`);
    
    let ilkIndeks = reqemler.indexOf(9);
    let sonIndeks = reqemler.lastIndexOf(9);
    
    output.push(`9-un ilk mövqeyi: ${ilkIndeks}`);
    output.push(`9-un son mövqeyi: ${sonIndeks}`);
    
    if (ilkIndeks !== sonIndeks) {
        output.push("9 rəqəmi təkrarlanır");
    }
    
    toggleResult("res2", output.join("\n"));
}

// TAPŞIRIQ 3 
function showTask3() {
    let hefte = ["B.e", "Ç.a", "C", "C.a", "C", "Ş", "B"]; 
    let isGunleri = hefte.slice(0, 5);
    let istirahetGunleri = hefte.slice(-2);
    
    let output = [
        `İş günləri: [${isGunleri.join(', ')}]`,
        `İstirahət günləri: [${istirahetGunleri.join(', ')}]`,
        `Orijinal massiv (dəyişməməlidir): [${hefte.join(', ')}]`
    ];
    
    toggleResult("res3", output.join("\n"));
}

// TAPŞIRIQ 4 
function showTask4() {
    let fennler = ["HTML", "CSS", "Python", "JavaScript"];
    let output = [];
    
    fennler.splice(2, 1, "C#");
    output.push(`Python dəyişdirildikdən sonra: [${fennler.join(', ')}]`);
    
    fennler.splice(2, 0, "Bootstrap");
    output.push(`Bootstrap əlavə edildikdən sonra: [${fennler.join(', ')}]`);
    
    let silinenFennler = fennler.splice(-2, 2);
    output.push(`Qalan fənlər: [${fennler.join(', ')}]`);
    output.push(`Silinən fənlər massivi: [${silinenFennler.join(', ')}]`);
    
    toggleResult("res4", output.join("\n"));
}

// TAPŞIRIQ 5
function showTask5() {
    let qrupA = ["Ayan", "Murad"];
    let qrupB = ["Leyla", "Tural", "Nigar"];
    let butunQrup = qrupA.concat(qrupB);
    
    let output = [
        `Vergüllə format: ${butunQrup.join(", ")}`,
        `Payp ( | ) ilə format: ${butunQrup.join(" | ")}`
    ];
    
    toggleResult("res5", output.join("\n"));
}

// TAPŞIRIQ 6 
function showTask6() {
    let ballar = [45, 8, 120, 73, 19];
    let output = [];
    
    ballar.sort((a, b) => a - b);
    output.push(`Artan sıra: [${ballar.join(', ')}]`);
    
    ballar.reverse();
    output.push(`Azalan sıra: [${ballar.join(', ')}]`);
    
    let meyveler = ["banan", "alma", "üzüm"];
    meyveler.sort((a, b) => a.localeCompare(b));
    output.push(`Əlifba sırası ilə meyvələr: [${meyveler.join(', ')}]`);
    
    toggleResult("res6", output.join("\n"));
}

// TAPŞIRIQ 7 
function showTask7() {
    let mehsullar = ["telefon", "noutbuk", "qulaqlıq"];
    let qiymetler = [900, 1500, 120];
    let output = [];
    
    mehsullar.forEach((mehsul, index) => {
        output.push(`${index + 1}. ${mehsul} - ${qiymetler[index]} AZN`);
    });
    
    toggleResult("res7", output.join("\n"));
}

// TAPŞIRIQ 8
function showTask8() {
    let imtahanBallari = [40, 85, 92, 55, 78, 61];
    
    let kecenler = imtahanBallari.filter(bal => bal >= 60);
    let bonuslu = imtahanBallari.map(bal => bal + 5);
    let zincirleme = imtahanBallari.filter(bal => bal >= 60).map(bal => bal + 5);
    
    let output = [
        `Keçid balını toplayanlar (60+): [${kecenler.join(', ')}]`,
        `5 bonus bal əlavə olunmuş: [${bonuslu.join(', ')}]`,
        `Keçənlərin bonuslu qiymətləri (Zəncir): [${zincirleme.join(', ')}]`
    ];
    
    toggleResult("res8", output.join("\n"));
}

// TAPŞIRIQ 9
function showTask9() {
    let yaslar = [16, 22, 19, 15, 30];
    
    let ilkBoyuk = yaslar.find(yas => yas > 18);
    let ilkBoyukIndex = yaslar.findIndex(yas => yas > 18);
    let azyasliVarmi = yaslar.some(yas => yas < 18);
    let hammiBoyukdurmu = yaslar.every(yas => yas > 18);
    
    let output = [
        `18-dən böyük ilk yaş: ${ilkBoyuk}`,
        `Onun indeksi: ${ilkBoyukIndex}`,
        `Massivdə heç olmasa bir azyaşlı varmı?: ${azyasliVarmi ? 'Bəli' : 'Xeyr'}`,
        `Hamı 18 yaşından böyükdürmü?: ${hammiBoyukdurmu ? 'Bəli' : 'Xeyr'}`
    ];
    
    toggleResult("res9", output.join("\n"));
}

// TAPŞIRIQ 10 (Sənin kodun əsasında)
function showTask10() {
    let satislar = [120, 45, 300, 80, 150];
    let output = [];
    
    let umumiCem = satislar.reduce((total, mebleg) => total + mebleg, 0);
    output.push(`Ümumi satış məbləği: ${umumiCem} AZN`);
    
    let enBoyukSatis = satislar.reduce((max, mebleg) => {
        return mebleg > max ? mebleg : max;
    }, satislar[0]);
    output.push(`Ən böyük satış: ${enBoyukSatis} AZN`);
    
    let yuksekSatislarCemi = satislar
        .filter(mebleg => mebleg > 100)
        .reduce((total, mebleg) => total + mebleg, 0);
    output.push(`100-dən böyük satışların cəmi: ${yuksekSatislarCemi} AZN`);
    
    toggleResult("res10", output.join("\n"));
}