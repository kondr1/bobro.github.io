const MAIN_BANNER = "Banners/banner.webp";

const CATEGORIES = [
    { id: "choice-buldzhat", name: "Выбор БУЛДЖАТь", banner: "Banners/buldz.webp", cards: true, ratio: "2 / 3",
         images: {
        "Onimusha: Way of the Sword": "Pictures/onimusha.webp", "Queen Domain": "Pictures/queen.webp", "Mewgenics ": "Pictures/mewgenics.webp",
        "Mina the Hollower": "Pictures/mina.webp", "Call of Duty®: Modern Warfare 4": "Pictures/call.webp", "World of Warcraft: Forever": "Pictures/world.webp", "Mortal Shell II": "Pictures/mortal.webp", "Welcome to Elderfield": "Pictures/welcome.webp", "Crimson Desert": "Pictures/crimson.webp" },
        nominees: [
        "Onimusha: Way of the Sword", "Queen Domain", "Mewgenics ",
        "Mina the Hollower", "Call of Duty®: Modern Warfare 4", "World of Warcraft: Forever", "Mortal Shell II", "Welcome to Elderfield", "Crimson Desert"] },

    { id: "game-of-the-year", name: "Игра Года", banner: "Banners/year.webp", cards: true, ratio: "2 / 3",
        images: { "Resident Evil Requiem": "Pictures/resident.webp", "Grand Theft Auto VI": "Pictures/gta.webp", "007: First Light": "Pictures/007.webp",
        "Control: Resonant": "Pictures/control.webp", "Lego Batman: Legacy of the Dark Knight": "Pictures/lego.webp", "Mewgenics": "Pictures/mewgenics.webp",
        "Ace Combat 8: Wings of Theve": "Pictures/ace.webp", "Pragmata": "Pictures/pragmata.webp" },
        nominees: [
        "Resident Evil Requiem", "Grand Theft Auto VI", "007: First Light",
        "Control: Resonant", "Lego Batman: Legacy of the Dark Knight", "Mewgenics", "Ace Combat 8: Wings of Theve", "Pragmata"] },

    { id: "single-player", name: "Single-Player Года", banner: "Banners/single.webp", cards: true, ratio: "2 / 3",
        images: {
        "Resident Evil Requiem": "Pictures/resident.webp", "Grand Theft Auto VI": "Pictures/gta.webp", "PRAGMATA": "Pictures/pragmata.webp",
        "007: First Light": "Pictures/007.webp", "Control: Resonant": "Pictures/control.webp", "Crimson Desert": "Pictures/crimson.webp", "Onimusha: Way of the Sword": "Pictures/onimusha.webp",
        "Lego Batman: Legacy of the Dark Knight": "Pictures/lego.webp" },
        nominees: [
        "Resident Evil Requiem", "Grand Theft Auto VI", "PRAGMATA", "007: First Light",
        "Control: Resonant", "Crimson Desert", "Onimusha: Way of the Sword",
        "Lego Batman: Legacy of the Dark Knight"] },

    { id: "multiplayer", name: "Multiplayer Года", banner: "Banners/multiplayer.webp", cards: true, ratio: "2 / 3",
        images: {
        "Call of Duty: Modern Warfare 4": "Pictures/call.webp", "Marathon": "Pictures/marathon.webp",
        "Gears of War: E-Day": "Pictures/gears.webp", "Star Wars: Galactic Racer": "Pictures/star.webp",
        "Forza Horizon 6": "Pictures/forza.webp", "Marvel Tōkon: Fighting Souls": "Pictures/marvel.webp",
        "2XKO": "Pictures/2xko.webp", "Avatar Legends: The Fighting Game": "Pictures/avatar.webp" },
        nominees: [
        "Call of Duty: Modern Warfare 4", "Marathon", "Gears of War: E-Day",
        "Star Wars: Galactic Racer", "Forza Horizon 6", "Marvel Tōkon: Fighting Souls",
        "2XKO", "Avatar Legends: The Fighting Game"] },

    { id: "friend-slop", name: "Френдслоп Года", banner: "Banners/friendslop.webp", cards: true, ratio: "2 / 3",
        images: {
        "Big Walk": "Pictures/big.webp", "How to Fish": "Pictures/fish.webp", "Bombanana": "Pictures/bomb.webp",
        "Grain Rot": "Pictures/grain.webp", "Crashout Crew": "Pictures/crashout.webp", "Dumb Ways to Build": "Pictures/dumb.webp",
        "YAPYAP": "Pictures/yapyap.webp", "MECCHA CHAMELEON": "Pictures/mecha.webp" },
        nominees: [
        "Big Walk", "How to Fish", "Bombanana", "Grain Rot",
        "Crashout Crew", "Dumb Ways to Build", "YAPYAP", "MECCHA CHAMELEON"] },

    { id: "indie", name: "Инди Года", banner: "Banners/indie.webp", cards: true, ratio: "2 / 3",
        images: { "Big Walk": "Pictures/big.webp", "Mina the Hollower": "Pictures/mina.webp", "Meccha Chameleon": "Pictures/mecha.webp",
        "Valheim": "Pictures/valheim.webp", "Mewgenics": "Pictures/mewgenics.webp", "Pathologic 3": "Pictures/pathologic.webp",
        "How to Fish": "Pictures/fish.webp", "MOUSE: P.I. For Hire": "Pictures/mouse.webp" },
        nominees: [
        "Big Walk", "Mina the Hollower", "Meccha Chameleon", "Valheim",
        "Mewgenics", "Pathologic 3", "How to Fish", "MOUSE: P.I. For Hire"] },

    { id: "shooter", name: "Шутер Года", banner: "Banners/shooter.webp", cards: true, ratio: "2 / 3",
        images: {
        "Marathon": "Pictures/marathon.webp", "Call of Duty: Modern Warfare 4": "Pictures/call.webp",
        "PRAGMATA": "Pictures/pragmata.webp", "Gears of War: E-Day": "Pictures/gears.webp",
        "High on Life 2": "Pictures/high.webp", "Highguard": "Pictures/highguard.webp",
        "MOUSE: P.I. For Hire": "Pictures/mouse.webp", "No More Room in Hell 2": "Pictures/no.webp" },
        nominees: [
        "Marathon", "Call of Duty: Modern Warfare 4", "PRAGMATA", "Gears of War: E-Day",
        "High on Life 2", "Highguard", "MOUSE: P.I. For Hire", "No More Room in Hell 2"] },

    { id: "strategy", name: "Стратегия Года", banner: "Banners/strategy.webp", cards: true, ratio: "2 / 3",
        images: {
        "Star Wars: Zero Company": "Pictures/zero.webp", "Mewgenics": "Pictures/mewgenics.webp", "Anno 117: Pax Romana": "Pictures/anno.webp",
        "Going Medieval": "Pictures/medieval.webp", "Terra Invicta": "Pictures/terra.webp", "Pioneers of Pagonia": "Pictures/pioneers.webp" },
        nominees: [
        "Star Wars: Zero Company", "Mewgenics", "Anno 117: Pax Romana",
        "Going Medieval", "Terra Invicta", "Pioneers of Pagonia"] },

    { id: "rpg", name: "RPG Года", banner: "Banners/rpg.webp", cards: true, ratio: "2 / 3",
        images: {
        "The Blood of Dawnwalker": "Pictures/dawnwalker.webp", "Phantom Blade Zero": "Pictures/phantom.webp", "Nioh 3": "Pictures/nioh.webp", "Crimson Desert": "Pictures/crimson.webp", "Of Ash and Steel": "Pictures/ash.webp", 
        "Mortal Shell II": "Pictures/mortal.webp",
        "Minecraft Dungeons II": "Pictures/minecraft.webp", "Monster Hunter Stories 3: Twisted Reflection": "Pictures/monster.webp" },
        nominees: [
        "The Blood of Dawnwalker", "Phantom Blade Zero", "Nioh 3", "Crimson Desert", "Of Ash and Steel", "Mortal Shell II",
        "Minecraft Dungeons II", "Monster Hunter Stories 3: Twisted Reflection"] },

    { id: "simulator", name: "Симулятор Года", banner: "Banners/simulator.webp", cards: true, ratio: "2 / 3",
        images: {
        "Maid Cafe Simulator": "Pictures/maid.webp", "Low-Budget Repairs": "Pictures/low.webp",
        "Cheap Car Repair": "Pictures/cheap.webp", "Scrap Mechanic": "Pictures/scrap.webp",
        "IRON NEST: Heavy Turret Simulator": "Pictures/iron.webp", "TCG Card Shop Simulator": "Pictures/tcg.webp",
        "ReStory: Chill Electronics Repairs": "Pictures/restory.webp", "Nivalis Nights": "Pictures/nivalis.webp"
        },
        nominees: [
        "Maid Cafe Simulator", "Low-Budget Repairs", "Cheap Car Repair", "Scrap Mechanic",
        "IRON NEST: Heavy Turret Simulator", "TCG Card Shop Simulator",
        "ReStory: Chill Electronics Repairs", "Nivalis Nights"] },

    { id: "horror", name: "Хоррор Года", banner: "Banners/horror.webp", cards: true, ratio: "2 / 3",
        images: {
        "Resident Evil Requiem": "Pictures/resident.webp", "Silent Hill: Townfall": "Pictures/silent.webp",
        "Reanimal": "Pictures/reanimal.webp", "Pathologic 3": "Pictures/pathologic.webp",
        "Halloween: The Game": "Pictures/halloween.webp", "Clive Barker's Hellraiser: Revival": "Pictures/hellraiser.webp" },
        nominees: [
        "Resident Evil Requiem", "Silent Hill: Townfall", "Reanimal",
        "Pathologic 3", "Halloween: The Game", "Clive Barker's Hellraiser: Revival"] },

    { id: "f2p", name: "F2P Года", banner: "Banners/f2p.webp", cards: true, ratio: "2 / 3",
        images: {
        "AION 2": "Pictures/aion.webp", "2XKO": "Pictures/2xko.webp", "Neverness to Everness": "Pictures/nte.webp",
        "Aniimo": "Pictures/animo.webp", "Pokemon Champions": "Pictures/pokemon.webp",
        "Arknights: Endfield": "Pictures/arknights.webp", "Duet Night Abyss": "Pictures/duet.webp", "Persona 5: The Phantom X": "Pictures/p5x.webp" },
        nominees: [
        "AION 2", "2XKO", "Neverness to Everness", "Aniimo",
        "Pokemon Champions", "Arknights: Endfield", "Duet Night Abyss",] },

    { id: "remaster-remake", name: "Remaster/Remake Года", banner: "Banners/remake.webp", cards: true, ratio: "2 / 3", 
        images: {
        "The Witcher 3: Wild Hunt Remastered": "Pictures/witcher.webp", "Gothic 1 Remake": "Pictures/gothic.webp",
        "Assassin's Creed IV: Black Flag Resynced": "Pictures/assassin.webp", "Trails in the Sky 2nd Chapter": "Pictures/trails.webp",
        "Halo: Campaign Evolved": "Pictures/halo.webp",
        "The Legend of Zelda: Ocarina of Time": "Pictures/zelda.webp", "METAL GEAR SOLID: MASTER COLLECTION Vol.2": "Pictures/mgs.webp", "Shrek 2 Remastered": "Pictures/shrek.webp" }, 
        nominees: [
        "The Witcher 3: Wild Hunt Remastered", "Gothic 1 Remake",
        "Assassin's Creed IV: Black Flag Resynced", "Trails in the Sky 2nd Chapter", "Halo: Campaign Evolved", "The Legend of Zelda: Ocarina of Time",
        "METAL GEAR SOLID: MASTER COLLECTION Vol.2", "Shrek 2 Remastered"] },

    { id: "early-access", name: "Ранний Доступ Года", banner: "Banners/early.webp", cards: true, ratio: "2 / 3",
        images: {
        "Roadside Research": "Pictures/roadside.webp", "Slay the Spire 2": "Pictures/slay.webp",
        "Subnautica 2": "Pictures/subnautica.webp", "Dead as Disco": "Pictures/dead.webp",
        "Solasta II": "Pictures/solasta.webp", "Paralives": "Pictures/paralives.webp",
        "WARDOGS": "Pictures/wardogs.webp", "Deep Rock Galactic: Rogue Core": "Pictures/deep.webp" },
        nominees: [
        "Roadside Research", "Slay the Spire 2", "Subnautica 2", "Dead as Disco",
        "Solasta II", "Paralives", "WARDOGS", "Deep Rock Galactic: Rogue Core"] },

    { id: "dlc", name: "DLC Года", banner: "Banners/dlc.webp", cards: true, ratio: "2 / 3",
        images: {
        "Elden Ring Nightreign - The Forsaken Hollows": "Pictures/elden.webp", "Frostpunk 2 - Fractured Utopias": "Pictures/frostpunk.webp",
        "Dragon's Dogma 2 - Dark Arisen": "Pictures/dragons.webp", "Crimson Desert Enhanced: Charting the Unknown": "Pictures/crimsonc.webp",
        "DOOM: The Dark Ages Revelations": "Pictures/doom.webp", "Ghost of Yotei: Echoes of Sekigahara": "Pictures/ghost.webp" },
        nominees: [
        "Elden Ring Nightreign - The Forsaken Hollows", "Frostpunk 2 - Fractured Utopias",
        "Dragon's Dogma 2 - Dark Arisen", "Crimson Desert Enhanced: Charting the Unknown",
        "DOOM: The Dark Ages Revelations", "Ghost of Yotei: Echoes of Sekigahara"] },

    { id: "shame", name: "Позор Года", banner: "Banners/pozor.webp", cards: true, ratio: "2 / 3",
        images: {
        "Tiny Bunny": "Pictures/tiny.webp", "s&box": "Pictures/s&box.webp", "Highguard": "Pictures/highguard.webp",
        "Ashes of Creation": "Pictures/ashes.webp", "Life is Strange: Reunion": "Pictures/life.webp",
        "Mixtape": "Pictures/mixtape.webp", "Marvel's Wolverine": "Pictures/wolverine.webp" },
        nominees: [
        "Tiny Bunny", "s&box", "Highguard", "Ashes of Creation",
        "Life is Strange: Reunion", "Mixtape", "Marvel's Wolverine"] },

    { id: "soundtrack", name: "Лучший Саундтрек", banner: "Banners/sound.webp", cards: true, ratio: "2 / 3",
        images: {
        "Resident Evil Requiem": "Pictures/resident.webp", "Trails in the Sky 2nd Chapter": "Pictures/trails.webp",
        "Control Resonant": "Pictures/control.webp", "Onimusha: Way of the Sword": "Pictures/onimusha.webp",
        "007: First Light": "Pictures/007.webp", "Ace Combat 8": "Pictures/ace.webp", "Mewgenics": "Pictures/mewgenics.webp" },
        nominees: [
        "Resident Evil Requiem", "Trails in the Sky 2nd Chapter",
        "Onimusha: Way of the Sword", "Control Resonant", "007: First Light", "Ace Combat 8", "Mewgenics"] },

    { id: "expedition", name: "Экспедиция года", banner: "Banners/sort.webp", cards: true, ratio: "2 / 3",
        images: {
        "Clair Obscur: Expedition 33": "Pictures/expedition.webp" },
        nominees: [
        "Clair Obscur: Expedition 33"] },

    { id: "most-anticipated", name: "Ожидание Года", banner: "Banners/anticipated.webp", cards: true, ratio: "2 / 3",
        images: { "Persona 6": "Pictures/persona.webp", "Ananta": "Pictures/ananta.webp", "Fable": "Pictures/fable.webp",
        "Stranger Than Heaven": "Pictures/stranger.webp", "The Witcher 4": "Pictures/witcher4.webp", "Final Fantasy VII Revelation": "Pictures/ff7.webp", "Star Citizen": "Pictures/starcitizen.webp", 
        "Resident Evil Veronica": "Pictures/veronica.webp" },
        nominees: [
        "Persona 6", "Ananta", "Fable",
        "Stranger Than Heaven", "The Witcher 4", "Final Fantasy VII Revelation", "Star Citizen", "Resident Evil Veronica"] },

    { id: "man-of-the-year", name: "Мужчина Года", banner: "Banners/man.webp", cards: true,
        images: {
        "Миямото Мусаси - Onimusha: Way of the Sword": "Characters/miamoto.webp", "Джеймс Бонд - 007: First Light": "Characters/007.webp",
        "Дилан Фейден - Control Resonant": "Characters/Dilan.webp", "Леон Кеннеди - Resident Evil Requiem": "Characters/leon.webp",
        "Логан - Wolverine": "Characters/logan.webp", "Джейсон Дюваль - GTA VI": "Characters/jason.webp",
        "Хью - Pragmata": "Characters/hugh.webp" },
        nominees: [
        "Миямото Мусаси - Onimusha: Way of the Sword", "Джеймс Бонд - 007: First Light",
        "Дилан Фейден - Control Resonant", "Леон Кеннеди - Resident Evil Requiem",
        "Логан - Wolverine", "Джейсон Дюваль - GTA VI", "Хью - Pragmata"] },

    { id: "woman-of-the-year", name: "Женщина Года", banner: "Banners/woman.webp", cards: true,
        images: {
        "Грейс Эшкрофт - Resident Evil Requiem": "Characters/grace.webp", "Диана - PRAGMATA": "Characters/diana.webp",
        "Люсия Кэминос - GTA VI": "Characters/Lucia.webp", "Мистик - Wolverine": "Characters/mystique.webp",
        "Таша Северская - Ace Combat 8": "Characters/tasha.webp", "Эмма - Beast of Reincarnation": "Characters/emma.webp",
        "Лакра - The Blood of Dawnwalker": "Characters/lakra.webp", "Тереза Лорка - 007: First Light": "Characters/teresa.webp" },
        nominees: [
        "Грейс Эшкрофт - Resident Evil Requiem", "Диана - PRAGMATA",
        "Люсия Кэминос - GTA VI", "Мистик - Wolverine", "Таша Северская - Ace Combat 8",
        "Эмма - Beast of Reincarnation", "Лакра - The Blood of Dawnwalker", "Тереза Лорка - 007: First Light"] },

    { id: "sort-10000-shit", name: "Сортировка Года", banner: "Banners/sort.webp", cards: true, ratio: "2 / 3",
        images: {
        "Librarian: Tidy Up the Arcane Library!": "Pictures/librarian.webp", "Never Sort By Color": "Pictures/never.webp",
        "Cellar Keeper": "Pictures/cellar.webp", "Storehand": "Pictures/storehand.webp", "Sort Them Ducks": "Pictures/ducks.webp" },
        nominees: [
        "Librarian: Tidy Up the Arcane Library!", "Never Sort By Color",
        "Cellar Keeper", "Storehand", "Sort Them Ducks"] },

    { id: "pw2-date", name: "Дата Выхода ПВ2", banner: "Banners/pw2.webp", nominees: [
        "31 декабря 2027", "«Надо бы этого чела забанить» - Булджать",
        "3 сентября (вставить число) года", "Когда забудут про нее", "Когда руки дотянутся", "67 Августа"] }
];


function setBanner(img, category) {
    const src = category.banner || MAIN_BANNER;

    img.onerror = () => {
        if (img.getAttribute("src") !== MAIN_BANNER) {
            console.warn("[banners] Файл не загрузился, ставлю главный баннер:", src);
            img.setAttribute("src", MAIN_BANNER);
        }
    };

    if (img.getAttribute("src") !== src) img.setAttribute("src", src);
    img.alt = category.name;
}
