import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, PartyPopper, SkipForward, CheckCircle, XCircle, Home, MonitorPlay, Film, Users, Music, Coffee, Check, Trophy, Save, UserPlus, Calendar, Bomb, Flame, Skull, Lock, ArrowRight, Eye, Zap, MessageCircle, Trash2, Shuffle, ThermometerSun, AlertTriangle, Settings, Ghost, Fingerprint, Timer, HelpCircle, Gamepad2, Smartphone, Lightbulb } from 'lucide-react';

// --- KONFIGURATION & DATEN ---
//App password
const APP_PASSWORD = "party"; 

const CATEGORY_DATA = {
  movies: {
    id: 'movies',
    label: "Filme & Serien",
    icon: <Film size={24} />,
    color: "from-red-500 to-orange-500",
    words: ["Harry Potter", "Titanic", "Spongebob", "Darth Vader", "Game of Thrones", "Der König der Löwen", "Breaking Bad", "Star Wars", "Barbie", "Avatar", "Spider-Man", "Wednesday", "Stranger Things", "Die Eiskönigin", "James Bond", "Findet Nemo", "Joker", "Minions", "Friends", "Squid Game"]
  },
  people: {
    id: 'people',
    label: "Bekannte Personen",
    icon: <Users size={24} />,
    color: "from-blue-500 to-cyan-500",
    words: ["Angela Merkel", "Donald Trump", "Albert Einstein", "Elon Musk", "Taylor Swift", "Cristiano Ronaldo", "Beyoncé", "Barack Obama", "Micky Maus", "Super Mario", "Papst Franziskus", "Arnold Schwarzenegger", "Heidi Klum", "Mark Zuckerberg", "Billie Eilish", "Lionel Messi", "Dwayne Johnson", "Kim Kardashian", "Mozart", "Cleopatra"]
  },
  songs: {
    id: 'songs',
    label: "Songtitel",
    icon: <Music size={24} />,
    color: "from-purple-500 to-pink-500",
    words: ["Last Christmas", "Atemlos durch die Nacht", "Happy Birthday", "Let it Go", "Gangnam Style", "Despacito", "Bohemian Rhapsody", "Thriller", "Shape of You", "Macarena", "99 Luftballons", "Waka Waka", "All I Want for Christmas", "Flowers", "Bad Guy", "Rolling in the Deep", "Mambo No. 5", "Griechischer Wein", "Poker Face", "Umbrella"]
  },
  objects: {
    id: 'objects',
    label: "Alltagsgegenstände",
    icon: <Coffee size={24} />,
    color: "from-green-500 to-emerald-500",
    words: ["Banane", "Zahnbürste", "Staubsauger", "Hubschrauber", "Schokolade", "Bratwurst", "Kühlschrank", "Toilettenpapier", "Smartphone", "Gummistiefel", "Kaffeemaschine", "Regenschirm", "Socke", "Pizza", "Fahrrad", "Mikrowelle", "Klopümpel", "Sonnenbrille", "Laptop", "Quietscheente"]
  }
};

const BOMB_TASKS = [
  "Automarken", "Pizzabeläge", "Dinge im Bad", "Hunderassen", "Deutsche Städte", "Dinge, die rot sind", "Kleidungsstücke", "Berufe", "Supermarkt-Produkte", "Dinge, die man werfen kann", "Fast-Food Ketten", "Fußballvereine", "Länder in Europa", "Dinge, die schwimmen", "Tiere im Zoo", "Eissorten", "Dinge in einer Handtasche", "Star Wars Charaktere", "Möbelstücke", "Pokemon"
];

const WOP_LEVELS = {
  soft: {
    id: 'soft', label: 'Soft', color: 'from-green-400 to-emerald-600', icon: <Coffee size={18} />, description: "Perfekt zum Aufwärmen & Kennenlernen.",
    data: {
      truth: ["Was ist dein Lieblingsessen?", "Welchen Film hast du zuletzt gesehen?", "Was würdest du mit einer Million Euro machen?", "Was war dein schönster Urlaub?", "Hast du ein verstecktes Talent?", "Bist du eher Frühaufsteher oder Nachteule?", "Was ist dein Traumberuf?", "Welches Tier wärst du gerne?", "Was nervt dich am meisten an anderen?", "Was ist deine Lieblings-App?", "Welches Lied singst du unter der Dusche?", "Was war dein liebstes Schulfach?", "Hattest du als Kind einen imaginären Freund?", "Was ist dein liebstes Disney-Film?", "Was würdest du auf eine einsame Insel mitnehmen?", "Glaubst du an Aliens?", "Was ist dein peinlichster Spitzname?", "Wovor hast du irrationalerweise Angst?", "Was ist das Netteste, das jemand für dich getan hat?", "Welche Superkraft hättest du gerne?"],
      dare: ["Mache 5 Kniebeugen.", "Versuche, deine Nase mit der Zunge zu berühren.", "Halte 10 Sekunden lang die Luft an.", "Erzähle einen Flachwitz.", "Gehe einmal um deinen Stuhl herum.", "Mache ein lustiges Gesicht.", "Sprich den nächsten Satz rückwärts.", "Umarme die Person links von dir.", "Trinke ein Glas Wasser auf Ex.", "Balanceiere einen Gegenstand auf dem Kopf.", "Mach den Moonwalk.", "Lass dir von der Gruppe eine Frisur machen.", "Rede 2 Minuten lang ohne 'Ja' oder 'Nein' zu sagen.", "Mach ein Selfie mit der Person gegenüber.", "Lies die letzte Nachricht vor, die du bekommen hast.", "Verhalte dich wie ein Huhn.", "Sing den Refrain von 'Atemlos'.", "Lass dich kitzeln (kurz)."]
    }
  },
  party: {
    id: 'party', label: 'Party', color: 'from-blue-500 to-violet-600', icon: <PartyPopper size={18} />, description: "Lustig, verrückt & etwas peinlich.",
    data: {
      truth: ["Was ist das Dümmste, das du je getan hast?", "In wen aus der Runde warst du schon mal verknallt?", "Wann hast du das letzte Mal gelogen?", "Was ist dein peinlichstes Erlebnis?", "Wer in dieser Runde hat den schlechtesten Musikgeschmack?", "Hast du schon mal was geklaut?", "Was ist deine schlechteste Angewohnheit?", "Welches Gerücht hast du mal verbreitet?", "Würdest du für 1000€ deine Haare abrasieren?", "Wer in der Runde ist am lustigsten?", "Hast du schon mal in ein Schwimmbad gepinkelt?", "Was ist das Ekligste, was du je gegessen hast?", "Welches Foto auf deinem Handy ist dir am peinlichsten?", "Hast du schon mal jemanden geghostet?", "Wann hast du zuletzt geweint und warum?", "Hast du schon mal dein Alter gefälscht?", "Wurdest du schon mal irgendwo rausgeworfen?", "Welche Nachricht hast du bereut gesendet zu haben?"],
      dare: ["Tanze 30 Sekunden ohne Musik.", "Lass dich von der Gruppe schminken/bemalen.", "Rufe jemanden an und singe Happy Birthday.", "Tausche ein Kleidungsstück mit jemandem.", "Lass jemanden deine Frisur neu stylen.", "Poste das letzte Foto deiner Galerie in deine Story.", "Iss einen Löffel Senf/Ketchup pur.", "Imitiere ein Tier, bis es erraten wird.", "Lass dir von der Person rechts einen neuen Spitznamen geben.", "Sprich 2 Runden lang nur flüsternd.", "Lauf einmal um das Haus/den Block und schreie 'Ich liebe Party Up!'.", "Lass jemanden eine Nachricht an einen deiner Kontakte schreiben.", "Versuche, deinen Ellbogen zu lecken.", "Trinke einen Shot ohne das Gesicht zu verziehen."]
    }
  },
  spicy: {
    id: 'spicy', label: 'Spicy', color: 'from-red-500 to-rose-700', icon: <Flame size={18} />, description: "Heiß, intim & nichts für Feiglinge.",
    data: {
      truth: ["Wer küsst in dieser Runde deiner Meinung nach am besten?", "Was ist dein größter 'Abturner'?", "Hattest du schon mal einen Traum von jemandem hier?", "Was trägst du gerade drunter?", "Wann hattest du deinen ersten Kuss?", "Was ist deine wildeste Fantasie?", "Würdest du jemanden aus der Runde daten?", "Was findest du am anderen Geschlecht am attraktivsten?", "Hattest du schon mal ein Erlebnis mit der Polizei?", "Was würdest du tun, wenn du einen Tag unsichtbar wärst (ehrlich!)?", "Auf welches Körperteil schaust du zuerst?", "Hattest du schon mal einen One-Night-Stand?", "Wer in der Runde hat den schönsten Hintern?", "Was war dein schlimmstes Date?", "Hast du schon mal Nudes verschickt?", "Wann hast du dich das letzte Mal richtig sexy gefühlt?", "Hast du schon mal Unterwäsche nicht gewechselt?", "Was ist dein peinlichster Kuss-Moment?"],
      dare: ["Massiere die Schultern der Person links von dir.", "Küsse jemanden auf die Wange (oder Hals).", "Lass jemanden einen Knutschfleck auf deinen Arm malen.", "Zeige deinen Browserverlauf.", "Lies deine letzte WhatsApp Nachricht vor.", "Setz dich für eine Runde auf den Schoß von jemandem.", "Flüstere der Person rechts etwas 'Hotttes' ins Ohr.", "Mache ein sexy Selfie und zeige es.", "Lass jemanden Eiswürfel in deinen Nacken gleiten.", "Bewerte die Kuss-Qualitäten der Anwesenden (Skala 1-10).", "Zieh ein Kleidungsstück aus (Accessoires zählen nicht).", "Knabber vorsichtig am Ohrläppchen deines Nachbarn.", "Mach einen Lapdance für eine Person deiner Wahl (30 sek).", "Lass dich füttern (blind)."]
    }
  }
};

const IMPOSTER_DATA = {
  locations: { id: 'locations', label: "Orte", icon: <Film size={24} />, color: "from-indigo-500 to-purple-600", items: [{ word: "Schule", hints: ["Lernen", "Tafel", "Pause"] }, { word: "Krankenhaus", hints: ["Arzt", "Gesundheit", "Notfall"] }, { word: "Strand", hints: ["Sand", "Meer", "Sonne"] }, { word: "Supermarkt", hints: ["Einkaufen", "Essen", "Kasse"] }, { word: "Kino", hints: ["Film", "Popcorn", "Leinwand"] }, { word: "Flughafen", hints: ["Reisen", "Flugzeug", "Koffer"] }, { word: "Fitnessstudio", hints: ["Sport", "Hantel", "Schwitzen"] }, { word: "Zoo", hints: ["Tiere", "Gehege", "Besucher"] }, { word: "Bibliothek", hints: ["Bücher", "Ruhe", "Lesen"] }, { word: "Restaurant", hints: ["Essen", "Kellner", "Menü"] }, { word: "Schwimmbad", hints: ["Wasser", "Baden", "Rutsche"] }, { word: "Kirche", hints: ["Gebet", "Glaube", "Sonntag"] }, { word: "Polizeistation", hints: ["Gesetz", "Uniform", "Sicherheit"] }, { word: "Bauernhof", hints: ["Tiere", "Feld", "Traktor"] }, { word: "Mond", hints: ["Weltraum", "Nacht", "Krater"] }] },
  jobs: { id: 'jobs', label: "Berufe", icon: <Users size={24} />, color: "from-cyan-500 to-teal-600", items: [{ word: "Lehrer", hints: ["Schule", "Unterricht", "Noten"] }, { word: "Arzt", hints: ["Patient", "Krankenhaus", "Heilen"] }, { word: "Polizist", hints: ["Uniform", "Gesetz", "Streife"] }, { word: "Feuerwehrmann", hints: ["Feuer", "Wasser", "Retten"] }, { word: "Pilot", hints: ["Fliegen", "Himmel", "Reisen"] }, { word: "Koch", hints: ["Küche", "Essen", "Restaurant"] }, { word: "Friseur", hints: ["Haare", "Schneiden", "Salon"] }, { word: "Bauer", hints: ["Feld", "Tiere", "Natur"] }, { word: "Astronaut", hints: ["Weltraum", "Rakete", "Anzug"] }, { word: "Kellner", hints: ["Bedienen", "Tablett", "Trinkgeld"] }] },
  food: { id: 'food', label: "Essen", icon: <Coffee size={24} />, color: "from-orange-400 to-red-500", items: [{ word: "Pizza", hints: ["Italien", "Rund", "Käse"] }, { word: "Sushi", hints: ["Fisch", "Reis", "Japan"] }, { word: "Burger", hints: ["Fast Food", "Fleisch", "Brötchen"] }, { word: "Eiscreme", hints: ["Kalt", "Süß", "Sommer"] }, { word: "Schokolade", hints: ["Süß", "Kakao", "Riegel"] }, { word: "Salat", hints: ["Gesund", "Grün", "Gemüse"] }, { word: "Suppe", hints: ["Löffel", "Heiß", "Schüssel"] }, { word: "Döner", hints: ["Fleisch", "Fladenbrot", "Soße"] }, { word: "Spaghetti", hints: ["Nudeln", "Lang", "Tomatensoße"] }, { word: "Pfannkuchen", hints: ["Mehl", "Pfanne", "Frühstück"] }] },
  leisure: { id: 'leisure', label: "Spiele & Freizeit", icon: <Gamepad2 size={24} />, color: "from-emerald-400 to-green-600", items: [{ word: "Fußball", hints: ["Ball", "Tor", "Rasen"] }, { word: "Schach", hints: ["Brett", "König", "Strategie"] }, { word: "Monopoly", hints: ["Geld", "Häuser", "Bank"] }, { word: "Poker", hints: ["Karten", "Chips", "Bluffen"] }, { word: "Camping", hints: ["Zelt", "Natur", "Feuer"] }, { word: "Bowling", hints: ["Kugel", "Pins", "Bahn"] }, { word: "Kino", hints: ["Film", "Popcorn", "Leinwand"] }, { word: "Angeln", hints: ["Fisch", "Rute", "Wasser"] }, { word: "Wandern", hints: ["Berge", "Rucksack", "Schuhe"] }, { word: "Yoga", hints: ["Matte", "Entspannung", "Dehnen"] }, { word: "Fortnite", hints: ["Battle Royale", "Bauen", "Skins"] }, { word: "Minecraft", hints: ["Blöcke", "Bauen", "Creeper"] }, { word: "Achterbahn", hints: ["Freizeitpark", "Schnell", "Looping"] }, { word: "Billard", hints: ["Queue", "Kugeln", "Tisch"] }, { word: "Darts", hints: ["Pfeile", "Scheibe", "Bullseye"] }] },
  tech: { id: 'tech', label: "Technologie", icon: <Smartphone size={24} />, color: "from-blue-400 to-indigo-500", items: [{ word: "Smartphone", hints: ["App", "Anrufen", "Tasche"] }, { word: "Laptop", hints: ["Arbeit", "Tastatur", "Klappbar"] }, { word: "Fernseher", hints: ["Bildschirm", "Fernbedienung", "Serie"] }, { word: "Kopfhörer", hints: ["Musik", "Ohren", "Kabel/Bluetooth"] }, { word: "Smartwatch", hints: ["Uhr", "Handgelenk", "Fitness"] }, { word: "Drohne", hints: ["Fliegen", "Kamera", "Fernsteuerung"] }, { word: "Roboter", hints: ["Maschine", "Zukunft", "Künstlich"] }, { word: "Tablet", hints: ["Touchscreen", "Flach", "Größer als Handy"] }, { word: "Kamera", hints: ["Foto", "Linse", "Erinnerung"] }, { word: "WLAN", hints: ["Internet", "Verbindung", "Unsichtbar"] }, { word: "Powerbank", hints: ["Akku", "Aufladen", "Unterwegs"] }, { word: "Maus", hints: ["Computer", "Klicken", "Cursor"] }, { word: "Drucker", hints: ["Papier", "Tinte", "Dokument"] }, { word: "VR-Brille", hints: ["Virtuell", "Augen", "3D"] }, { word: "Navi", hints: ["Auto", "Weg", "GPS"] }] },
  everyday: { id: 'everyday', label: "Gegenstände", icon: <Lightbulb size={24} />, color: "from-yellow-400 to-orange-500", items: [{ word: "Schlüssel", hints: ["Tür", "Schloss", "Metall"] }, { word: "Geldbeutel", hints: ["Geld", "Karten", "Tasche"] }, { word: "Brille", hints: ["Augen", "Sehen", "Nase"] }, { word: "Uhr", hints: ["Zeit", "Ticken", "Zeiger"] }, { word: "Regenschirm", hints: ["Wetter", "Nass", "Schutz"] }, { word: "Kamm", hints: ["Haare", "Frisur", "Zähne"] }, { word: "Zahnbürste", hints: ["Bad", "Zähne", "Morgen/Abend"] }, { word: "Löffel", hints: ["Essen", "Suppe", "Metall"] }, { word: "Kissen", hints: ["Schlafen", "Bett", "Weich"] }, { word: "Handtuch", hints: ["Trocknen", "Bad", "Stoff"] }, { word: "Stuhl", hints: ["Sitzen", "Tisch", "Beine"] }, { word: "Lampe", hints: ["Licht", "Helligkeit", "Schalter"] }, { word: "Spiegel", hints: ["Reflexion", "Sehen", "Bad"] }, { word: "Mülleimer", hints: ["Abfall", "Eimer", "Wegwerfen"] }, { word: "Seife", hints: ["Waschen", "Schaum", "Sauber"] }] }
};

// --- KOMPONENTEN ---

function LoginScreen({ onLogin }) {
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = onLogin(input);
    if (!success) {
      setError(true);
      setInput('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-8 animate-in zoom-in duration-500">
        <div className="text-center">
          <div className="inline-block p-4 rounded-full bg-slate-800 mb-4 shadow-lg border border-slate-700">
            <Lock size={40} className="text-blue-500" />
          </div>
          <h1 className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-violet-500 mb-2">
            PARTY UP
          </h1>
          <p className="text-slate-400">Zugriff nur für Partygäste</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="password"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                setError(false);
              }}
              placeholder="Passwort eingeben..."
              className={`w-full bg-slate-800 border-2 rounded-xl px-4 py-4 text-center text-xl tracking-widest focus:outline-none transition-colors ${
                error ? 'border-red-500 animate-pulse' : 'border-slate-700 focus:border-blue-500'
              }`}
              autoFocus
            />
            {error && <p className="text-red-500 text-sm text-center mt-2">Falsches Passwort!</p>}
          </div>
          
          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold text-lg flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-blue-900/20"
          >
            Eintreten <ArrowRight size={20} />
          </button>
        </form>
      </div>
    </div>
  );
}

function GameCard({ title, description, icon, color, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full text-left p-5 rounded-2xl bg-slate-800 border border-slate-700 shadow-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] group relative overflow-hidden ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:border-slate-500'}`}
    >
      <div className={`absolute inset-0 bg-gradient-to-r ${color} opacity-0 group-hover:opacity-10 transition-opacity`} />
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-xl font-bold mb-1">{title}</h3>
          <p className="text-sm text-slate-400">{description}</p>
        </div>
        <div className={`p-3 rounded-xl bg-gradient-to-br ${color} text-white shadow-lg shrink-0 ml-4`}>
          {icon}
        </div>
      </div>
    </button>
  );
}

function HomeScreen({ onStartCharades, onStartBomb, onStartWOP, onStartImposter, onShowLeaderboard }) {
  return (
    <div className="flex flex-col items-center justify-center h-screen p-6 space-y-6 animate-in fade-in zoom-in duration-500">
      <div className="text-center space-y-2 mb-4">
        <div className="inline-block p-4 rounded-full bg-gradient-to-tr from-pink-600 to-violet-600 shadow-lg shadow-pink-500/30 mb-4">
          <PartyPopper size={48} className="text-white" />
        </div>
        <h2 className="text-4xl font-extrabold tracking-tight">Party Up!</h2>
        <p className="text-slate-400">Wähle deinen Modus</p>
      </div>

      <div className="w-full max-w-md space-y-3 overflow-y-auto max-h-[60vh] pb-4">
        <GameCard 
          title="Stirnraten" 
          description="Einer rät, alle erklären. Sammle Punkte!"
          icon={<MonitorPlay />}
          color="from-blue-500 to-cyan-500"
          onClick={onStartCharades}
        />
        
        <GameCard 
          title="Zeitbombe" 
          description="Nenne Begriffe und gib weiter, bevor es knallt!"
          icon={<Bomb />}
          color="from-orange-500 to-red-600"
          onClick={onStartBomb}
        />

        <GameCard 
          title="Wahrheit oder Pflicht" 
          description="Der Klassiker in drei Schärfegraden."
          icon={<RotateCcw />}
          color="from-purple-500 to-pink-500"
          onClick={onStartWOP}
        />

        <GameCard 
          title="Imposter" 
          description="Finde den Spion in der Gruppe!"
          icon={<Ghost />}
          color="from-indigo-500 to-violet-700"
          onClick={onStartImposter}
        />

        <div className="pt-2">
          <button
            onClick={onShowLeaderboard}
            className="w-full text-left p-4 rounded-2xl bg-slate-800/50 border border-slate-700 hover:bg-slate-800 transition-all flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div className="p-2 rounded-lg bg-yellow-500/20 text-yellow-500">
                <Trophy size={20} />
              </div>
              <span className="font-bold text-lg text-slate-300 group-hover:text-white transition-colors">Bestenliste (Stirnraten)</span>
            </div>
            <SkipForward size={16} className="text-slate-500" />
          </button>
        </div>
      </div>
    </div>
  );
}

function CategoryScreen({ selected, onSelectionChange, onStartGame }) {
  const toggleCategory = (id) => { if (selected.includes(id)) { if (selected.length === 1) return; onSelectionChange(selected.filter(item => item !== id)); } else { onSelectionChange([...selected, id]); } };

  return (
    <div className="flex flex-col h-screen p-6 pt-20 relative">
      <h2 className="text-2xl font-bold mb-2">Kategorien wählen</h2>
      <p className="text-slate-400 mb-6">Wähle mindestens eine Kategorie.</p>
      <div className="flex-1 overflow-y-auto pb-24 grid grid-cols-1 gap-4">
        {Object.values(CATEGORY_DATA).map((cat) => {
          const isSelected = selected.includes(cat.id);
          return (
            <button key={cat.id} onClick={() => toggleCategory(cat.id)} className={`relative flex items-center p-4 rounded-xl border-2 transition-all ${isSelected ? 'border-transparent bg-slate-800 ring-2 ring-offset-2 ring-offset-slate-900 ring-blue-500' : 'border-slate-700 bg-slate-800/50 hover:bg-slate-800'}`}>
              {isSelected && (<div className={`absolute inset-0 rounded-xl bg-gradient-to-r ${cat.color} opacity-10`} />)}
              <div className={`p-3 rounded-lg bg-gradient-to-br ${cat.color} text-white mr-4 shadow-sm`}>{cat.icon}</div>
              <div className="flex-1 text-left"><h3 className="font-bold text-lg">{cat.label}</h3><p className="text-xs text-slate-400">{cat.words.length} Begriffe</p></div>
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${isSelected ? 'bg-blue-500 border-blue-500' : 'border-slate-600'}`}>{isSelected && <Check size={14} className="text-white" />}</div>
            </button>
          );
        })}
      </div>
      <div className="absolute bottom-6 left-6 right-6"><button onClick={() => onStartGame()} className="w-full py-4 rounded-full bg-blue-500 hover:bg-blue-600 text-white font-bold text-xl shadow-lg shadow-blue-500/30 transition-all active:scale-95">Spiel starten ({selected.length})</button></div>
    </div>
  );
}

function PrepareScreen({ onReady }) {
  const [countdown, setCountdown] = useState(null);
  useEffect(() => { if (countdown === null) return; if (countdown > 0) { const timer = setTimeout(() => setCountdown(c => c - 1), 1000); return () => clearTimeout(timer); } else { onReady(); } }, [countdown, onReady]);
  return (
    <div className="flex flex-col items-center justify-center h-screen p-6 text-center">
      {countdown === null ? (
        <div className="space-y-8 animate-in slide-in-from-bottom duration-500">
          <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-2xl max-w-sm"><h3 className="text-2xl font-bold mb-4 text-blue-400">Anleitung</h3><ul className="text-left space-y-4 text-slate-300"><li className="flex gap-3"><span className="bg-slate-700 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0">1</span><span>Handy an die Stirn.</span></li><li className="flex gap-3"><span className="bg-slate-700 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0">2</span><span>Freunde erklären den Begriff.</span></li><li className="flex gap-3"><span className="bg-slate-700 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0">3</span><span><strong className="text-green-400">Richtig?</strong> Rechts tippen.<br/><strong className="text-red-400">Passen?</strong> Links tippen.</span></li></ul></div>
          <button onClick={() => setCountdown(3)} className="w-full max-w-xs py-4 rounded-full bg-green-500 hover:bg-green-600 text-black font-bold text-xl shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all active:scale-95">Starten</button>
        </div>
      ) : (<div className="text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500 animate-pulse">{countdown === 0 ? "GO!" : countdown}</div>)}
    </div>
  );
}

function GameScreen({ words, onFinish }) {
  const [timeLeft, setTimeLeft] = useState(60);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [gameResults, setGameResults] = useState([]);
  const [score, setScore] = useState(0);
  const [flash, setFlash] = useState(null); 
  useEffect(() => { const timer = setInterval(() => { setTimeLeft(prev => { if (prev <= 0) return 0; return prev - 1; }); }, 1000); return () => clearTimeout(timer); }, []);
  useEffect(() => { if (timeLeft === 0) { onFinish(gameResults, score); } }, [timeLeft, onFinish, gameResults, score]);
  const handleAnswer = (isCorrect) => {
    setFlash(isCorrect ? 'green' : 'red'); setTimeout(() => setFlash(null), 300);
    const currentWord = words[currentWordIndex];
    const newResult = { word: currentWord, status: isCorrect ? 'correct' : 'skipped' };
    setGameResults(prev => [...prev, newResult]);
    if (isCorrect) setScore(prev => prev + 1);
    if (currentWordIndex < words.length - 1) { setCurrentWordIndex(prev => prev + 1); } else { onFinish([...gameResults, newResult], isCorrect ? score + 1 : score); }
  };
  const progressPercent = (timeLeft / 60) * 100;
  return (
    <div className={`relative flex flex-col items-center justify-center h-screen w-full transition-colors duration-300 ${flash === 'green' ? 'bg-green-600' : flash === 'red' ? 'bg-red-600' : 'bg-slate-900'}`}>
      <div className="absolute top-0 w-full p-6 pt-8 flex items-center gap-4 z-30 pointer-events-none"><div className="flex-1 h-3 bg-slate-700/50 rounded-full overflow-hidden backdrop-blur-sm border border-slate-600/30"><div className={`h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)] transition-all duration-1000 ease-linear ${timeLeft <= 10 ? 'bg-red-500 shadow-red-500/50' : ''}`} style={{ width: `${progressPercent}%` }} /></div><div className={`text-xl font-bold font-mono w-14 text-right ${timeLeft <= 10 ? 'text-red-400 animate-pulse' : 'text-white'}`}>{timeLeft}s</div></div>
      <div key={currentWordIndex} className="z-10 text-center px-4 animate-in zoom-in duration-200" style={{marginTop: '2rem'}}><h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-tight break-words shadow-black drop-shadow-lg">{words[currentWordIndex] || "Laden..."}</h2></div>
      <div className="absolute inset-0 flex z-20"><div onClick={() => handleAnswer(false)} className="w-1/2 h-full flex items-center justify-start pl-4 opacity-0 active:opacity-30 bg-red-500 transition-opacity cursor-pointer"><span className="text-white font-bold text-2xl -rotate-90">WEITER</span></div><div onClick={() => handleAnswer(true)} className="w-1/2 h-full flex items-center justify-end pr-4 opacity-0 active:opacity-30 bg-green-500 transition-opacity cursor-pointer"><span className="text-white font-bold text-2xl -rotate-90">RICHTIG</span></div></div>
      <div className="absolute bottom-10 w-full text-center text-slate-500 text-sm pointer-events-none"><div className="flex justify-between px-12 font-bold opacity-50"><span>← WEITER</span><span>RICHTIG →</span></div></div>
    </div>
  );
}

function ResultScreen({ score, results, knownPlayers, onSave, onRestart }) {
  const [name, setName] = useState('');
  const [showInput, setShowInput] = useState(false);
  return (
    <div className="flex flex-col h-screen p-6 max-w-2xl mx-auto">
      <div className="text-center mt-6 mb-4 space-y-2"><h2 className="text-slate-400 text-xl font-medium uppercase tracking-widest">Zeit abgelaufen!</h2><div className="text-7xl font-black text-white bg-clip-text bg-gradient-to-b from-white to-slate-400">{score} <span className="text-2xl text-slate-500 font-normal">Punkte</span></div></div>
      <div className="mb-4">{!showInput ? (<button onClick={() => setShowInput(true)} className="flex items-center justify-center gap-2 w-full py-3 bg-blue-600/20 text-blue-400 border border-blue-500/50 rounded-xl hover:bg-blue-600/30 transition-colors"><Trophy size={18} /> Ergebnis speichern?</button>) : (<div className="bg-slate-800 p-4 rounded-xl border border-slate-700 animate-in fade-in slide-in-from-top-4"><h3 className="text-sm text-slate-400 mb-2 font-bold uppercase">Wer hat gespielt?</h3>{knownPlayers.length > 0 && (<div className="flex flex-wrap gap-2 mb-3 max-h-24 overflow-y-auto">{knownPlayers.map(p => (<button key={p} onClick={() => setName(p)} className={`text-xs px-3 py-1 rounded-full border transition-colors ${name === p ? 'bg-blue-500 border-blue-500 text-white' : 'bg-slate-700 border-slate-600 text-slate-300 hover:border-slate-500'}`}>{p}</button>))}</div>)}<div className="flex gap-2"><input type="text" placeholder="Neuer Name..." value={name} onChange={(e) => setName(e.target.value)} className="flex-1 bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500" /><button disabled={!name.trim()} onClick={() => onSave(name)} className="bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-600 text-white px-4 rounded-lg font-bold flex items-center"><Save size={18} /></button></div></div>)}</div>
      <div className="flex-1 overflow-y-auto bg-slate-800/50 rounded-2xl border border-slate-700/50 p-4 space-y-2 mb-6">{results.map((res, idx) => (<div key={idx} className="flex items-center justify-between p-3 bg-slate-800 rounded-xl border border-slate-700"><span className="font-bold text-lg text-slate-200">{res.word}</span>{res.status === 'correct' ? (<CheckCircle className="text-green-500" />) : (<XCircle className="text-red-500" />)}</div>))}{results.length === 0 && (<div className="text-center text-slate-500 mt-10">Keine Wörter gespielt?</div>)}</div>
      <button onClick={onRestart} className="w-full py-4 rounded-full bg-slate-700 hover:bg-slate-600 text-white font-bold text-xl shadow-lg active:scale-95 flex items-center justify-center gap-2"><RotateCcw size={24} /> Weiter (Ohne Speichern)</button>
    </div>
  );
}

function BombPrepareScreen({ task, onStart, onNewTask, onHome }) {
  return (
    <div className="flex flex-col items-center justify-center h-screen p-6 text-center bg-slate-900 relative">
      <button onClick={onHome} className="absolute top-4 left-4 p-2 text-slate-500 hover:text-white bg-slate-800 rounded-full z-50"><Home size={20} /></button>
      <div className="max-w-sm w-full space-y-8 animate-in slide-in-from-bottom duration-500">
        <div className="bg-red-900/20 p-8 rounded-3xl border border-red-500/30 shadow-[0_0_30px_rgba(239,68,68,0.2)]">
          <div className="flex justify-center mb-6"><Bomb size={64} className="text-red-500 animate-bounce" /></div>
          <h3 className="text-xl font-bold mb-2 text-red-400 uppercase tracking-widest">Die Kategorie</h3>
          <h2 className="text-3xl font-black text-white leading-tight break-words">{task}</h2>
        </div>
        <div className="space-y-4">
          <button onClick={onStart} className="w-full py-5 rounded-full bg-gradient-to-r from-red-600 to-orange-600 text-white font-black text-2xl shadow-lg transition-all active:scale-95 animate-pulse">BOMBE ZÜNDEN</button>
          <button onClick={onNewTask} className="w-full py-3 text-slate-400 hover:text-white font-medium flex items-center justify-center gap-2"><RotateCcw size={16} /> Andere Kategorie</button>
        </div>
      </div>
    </div>
  );
}

function BombGameScreen({ task, onExplode, onHome }) {
  const [intensity, setIntensity] = useState(0);
  useEffect(() => {
    const isShortFuse = Math.random() < 0.2; 
    const min = isShortFuse ? 15000 : 30000;
    const max = isShortFuse ? 30000 : 60000;
    const duration = Math.floor(Math.random() * (max - min + 1) + min);
    const start = Date.now();
    const end = start + duration;
    const interval = setInterval(() => {
      const now = Date.now();
      const left = end - now;
      if (left <= 0) { clearInterval(interval); onExplode(); } 
      else { setIntensity(1 - (left / (end - start))); }
    }, 100);
    return () => clearInterval(interval);
  }, [onExplode]);
  const pulseSpeed = 2 - (intensity * 1.8);
  return (
    <div className="flex flex-col items-center justify-center h-screen p-6 text-center relative transition-colors duration-100" style={{backgroundColor: `rgba(${40 + intensity * 200}, 15, 20, 1)`}}>
      <button onClick={onHome} className="absolute top-6 right-6 p-3 bg-black/40 text-white/70 hover:text-white hover:bg-black/60 rounded-full z-50 backdrop-blur-md transition-all"><XCircle size={28} /></button>
      <div className="absolute inset-0 bg-red-600 rounded-full mix-blend-overlay opacity-20 animate-ping" style={{ animationDuration: `${pulseSpeed}s` }} />
      <div className="z-10 w-full max-w-md">
        <h3 className="text-xl font-medium text-red-200 uppercase tracking-widest mb-6 opacity-80">Nenne ein...</h3>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-12 drop-shadow-xl">{task}</h2>
        <div className="bg-black/30 backdrop-blur-md p-8 rounded-3xl border border-white/10">
          <p className="text-lg text-white font-bold mb-4">Begriff nennen &<br/>Handy weitergeben!</p>
          <Bomb size={120} className="mx-auto text-white" style={{ transform: `scale(${1 + intensity * 0.3}) rotate(${Math.sin(Date.now() / 100) * intensity * 20}deg)` }} />
        </div>
      </div>
    </div>
  );
}

function BombBoomScreen({ onHome }) {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white text-black text-center p-6 animate-in zoom-in duration-300">
      <div className="space-y-6">
        <Skull size={100} className="mx-auto text-black animate-bounce" />
        <h1 className="text-7xl font-black text-black">BOOM!</h1>
        <p className="text-2xl font-bold text-gray-800">Du hast verloren!</p>
        <div className="pt-12"><button onClick={onHome} className="px-10 py-4 rounded-full bg-black text-white font-bold text-xl hover:scale-105 transition-transform">Zurück zum Menü</button></div>
      </div>
    </div>
  );
}

function LeaderboardScreen({ entries, onBack }) {
  return (
    <div className="flex flex-col h-screen p-6 pt-20">
      <div className="text-center mb-8"><h2 className="text-3xl font-bold mb-2 flex items-center justify-center gap-3"><Trophy className="text-yellow-500" /> Bestenliste</h2><p className="text-slate-400">Stirnraten Rekorde</p></div>
      <div className="flex-1 overflow-y-auto bg-slate-800/30 rounded-2xl border border-slate-700/50 p-2 space-y-2 mb-6">
        {entries.length === 0 ? (<div className="flex flex-col items-center justify-center h-full text-slate-500 opacity-50"><Trophy size={48} className="mb-4" /><p>Noch keine Einträge.</p></div>) : (
          entries.map((entry, index) => (
            <div key={index} className="flex items-center p-4 bg-slate-800 rounded-xl border border-slate-700/50 relative overflow-hidden">
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-slate-400' : index === 2 ? 'bg-amber-600' : 'bg-transparent'}`} />
              <div className="flex flex-col flex-1 pl-2">
                <div className="flex items-baseline gap-2"><span className={`font-bold text-lg ${index < 3 ? 'text-white' : 'text-slate-300'}`}>{index + 1}. {entry.name}</span><span className="text-xs text-slate-500 flex items-center gap-1"><Calendar size={10} /> {entry.date}</span></div>
                <div className="flex gap-1 mt-1 overflow-hidden">{entry.categories.slice(0,3).map(catId => { const cat = CATEGORY_DATA[catId]; return cat ? (<span key={catId} className="text-[10px] px-1.5 py-0.5 rounded bg-slate-700 text-slate-400 truncate max-w-[80px]">{cat.label}</span>) : null; })}{entry.categories.length > 3 && <span className="text-[10px] text-slate-500">+{entry.categories.length - 3}</span>}</div>
              </div>
              <div className="text-2xl font-black text-white pl-4">{entry.score}</div>
            </div>
          ))
        )}
      </div>
      <button onClick={onBack} className="w-full py-4 rounded-full bg-slate-700 hover:bg-slate-600 text-white font-bold text-xl shadow-lg transition-all active:scale-95">Zurück</button>
    </div>
  );
}

function WOPSetupScreen({ players, onAdd, onRemove, onNext }) {
  const [name, setName] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;
    if (players.some(p => p.toLowerCase() === trimmedName.toLowerCase())) {
      setError("Diesen Spieler gibt es schon!");
      return;
    }
    onAdd(trimmedName);
    setName('');
    setError(null);
  };

  return (
    <div className="flex flex-col h-screen p-6 pt-20 animate-in fade-in duration-500">
      <div className="text-center mb-6"><h2 className="text-3xl font-black mb-2 text-white">Wer spielt mit?</h2><p className="text-slate-400">Füge alle Partygäste hinzu.</p></div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-6">
        <div className="flex gap-2"><input type="text" placeholder="Name eingeben..." value={name} onChange={(e) => { setName(e.target.value); if (error) setError(null); }} className={`flex-1 bg-slate-800 border rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 ${error ? 'border-red-500' : 'border-slate-700'}`} /><button type="submit" disabled={!name.trim()} className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-xl px-4"><UserPlus size={24} /></button></div>
        {error && <p className="text-red-500 text-sm ml-2">{error}</p>}
      </form>
      <div className="flex-1 overflow-y-auto mb-6"><div className="flex flex-wrap gap-2">{players.map((p, i) => (<div key={i} className="flex items-center gap-2 bg-slate-800 px-4 py-2 rounded-full border border-slate-700 animate-in zoom-in duration-200"><span className="font-bold">{p}</span><button onClick={() => onRemove(i)} className="text-slate-400 hover:text-red-500"><XCircle size={16} /></button></div>))}{players.length === 0 && (<div className="w-full text-center text-slate-500 mt-10">Noch keine Spieler eingetragen.</div>)}</div></div>
      <button onClick={onNext} disabled={players.length < 2} className="w-full py-4 rounded-xl bg-blue-500 disabled:opacity-50 disabled:grayscale font-bold text-xl shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2"><ArrowRight size={24} /> Weiter zur Auswahl</button>
    </div>
  );
}

function WOPLevelSelectScreen({ currentLevel, setLevel, onStartGame }) {
  return (
    <div className="flex flex-col h-screen p-6 pt-20 animate-in fade-in duration-500">
      <div className="text-center mb-8"><h2 className="text-3xl font-black mb-2 text-white">Schwierigkeit</h2><p className="text-slate-400">Wie mutig seid ihr heute?</p></div>
      <div className="flex-1 flex flex-col gap-4 overflow-y-auto pb-4">{Object.values(WOP_LEVELS).map((lvl) => (<button key={lvl.id} onClick={() => setLevel(lvl.id)} className={`flex items-center p-4 rounded-2xl border-2 transition-all group ${currentLevel === lvl.id ? `bg-slate-800 border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.2)]` : 'bg-slate-800/50 border-transparent hover:bg-slate-800'}`}><div className={`p-4 rounded-xl bg-gradient-to-br ${lvl.color} text-white mr-4 shadow-lg group-hover:scale-110 transition-transform`}>{lvl.icon}</div><div className="text-left flex-1"><h3 className="text-xl font-bold text-white mb-1 flex items-center gap-2">{lvl.label}{currentLevel === lvl.id && <CheckCircle size={16} className="text-blue-500" />}</h3><p className="text-xs text-slate-400 leading-snug">{lvl.description}</p></div></button>))}</div>
      <button onClick={onStartGame} className="w-full py-4 mt-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 font-bold text-xl shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2"><Play size={24} /> Los geht's!</button>
    </div>
  );
}

function WOPSelectScreen({ player, level, onChangeLevel, onSelect }) {
  const activeLevel = WOP_LEVELS[level];
  return (
    <div className="flex flex-col h-screen p-6 pt-10 animate-in fade-in duration-500 relative">
      <div className="flex justify-center items-center mb-6 relative w-full">
        <div className={`flex items-center justify-center gap-2 text-xs font-bold px-4 py-2 rounded-full bg-slate-800 border border-slate-700 shadow-sm`}><div className={`text-transparent bg-clip-text bg-gradient-to-r ${activeLevel.color}`}>{activeLevel.icon}</div><span className="text-slate-300 uppercase tracking-wider">{activeLevel.label}</span></div>
        <button onClick={onChangeLevel} className="absolute top-20 right-4 z-50 p-2 text-slate-500 hover:text-white transition-colors bg-slate-800/80 rounded-full border border-slate-700/50 backdrop-blur-sm"><Settings size={20} /></button>
      </div>
      <div className="text-center mb-8 mt-4"><p className="text-slate-400 uppercase tracking-widest text-xs mb-3 font-medium opacity-80">An der Reihe ist</p><div className="inline-block px-8 py-4 bg-white text-slate-900 rounded-2xl font-black text-3xl shadow-[0_0_30px_rgba(255,255,255,0.15)] animate-pulse">{player}</div></div>
      <div className="flex-1 flex flex-col gap-4 justify-center max-w-sm mx-auto w-full pb-4">
        <button onClick={() => onSelect('truth')} className="flex-1 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-3xl p-4 flex flex-col items-center justify-center gap-2 shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:scale-[1.02] active:scale-95 transition-all"><Eye size={42} className="text-white drop-shadow-md" /><h3 className="text-2xl font-black text-white uppercase tracking-wider">Wahrheit</h3></button>
        <button onClick={() => onSelect('dare')} className="flex-1 bg-gradient-to-br from-red-500 to-pink-600 rounded-3xl p-4 flex flex-col items-center justify-center gap-2 shadow-[0_0_30px_rgba(239,68,68,0.3)] hover:scale-[1.02] active:scale-95 transition-all"><Zap size={42} className="text-white drop-shadow-md" /><h3 className="text-2xl font-black text-white uppercase tracking-wider">Pflicht</h3></button>
      </div>
    </div>
  );
}

function WOPCardScreen({ card, onBack, onNext }) {
  const isTruth = card.type === 'truth';
  return (
    <div className={`flex flex-col h-screen p-6 pt-20 animate-in zoom-in duration-300 ${isTruth ? 'bg-blue-950' : 'bg-red-950'}`}>
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-sm bg-slate-900/80 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl relative overflow-hidden">
          <div className={`absolute -right-4 -top-4 opacity-10 ${isTruth ? 'text-blue-500' : 'text-red-500'}`}>{isTruth ? <Eye size={150} /> : <Zap size={150} />}</div>
          <div className="relative z-10 text-center space-y-6 mt-2">
            <h3 className={`text-xl font-bold uppercase tracking-widest ${isTruth ? 'text-cyan-400' : 'text-pink-400'}`}>{card.player}</h3>
            <p className="text-2xl font-bold leading-tight min-h-[160px] flex items-center justify-center drop-shadow-md">"{card.text}"</p>
            <div className="flex justify-center gap-2"><div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold border border-white/20 text-white/50 bg-black/20`}>{card.level.icon} {card.level.label}</div></div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 pb-8 max-w-sm mx-auto w-full"><button onClick={onBack} className="py-4 rounded-xl bg-slate-800 text-slate-300 font-bold hover:bg-slate-700 transition-colors">Zurück</button><button onClick={onNext} className={`py-4 rounded-xl font-bold text-white shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2 ${isTruth ? 'bg-cyan-600 hover:bg-cyan-500' : 'bg-red-600 hover:bg-red-500'}`}><Shuffle size={20} /> Nächste Runde</button></div>
    </div>
  );
}

function ImposterSetupScreen({ players, settings, categories, onAddPlayer, onRemovePlayer, onUpdateSettings, onUpdateCategories, onStart }) {
  const [name, setName] = useState('');
  const [error, setError] = useState(null);
  const handleSubmit = (e) => { e.preventDefault(); const trimmedName = name.trim(); if (!trimmedName) return; if (players.some(p => p.toLowerCase() === trimmedName.toLowerCase())) { setError("Name existiert bereits!"); return; } onAddPlayer(trimmedName); setName(''); setError(null); };
  const toggleCategory = (id) => { if (categories.includes(id)) { if (categories.length === 1) return; onUpdateCategories(categories.filter(c => c !== id)); } else { onUpdateCategories([...categories, id]); } };
  return (
    <div className="flex flex-col h-screen p-6 pt-20 animate-in fade-in duration-500">
      <div className="text-center mb-4"><h2 className="text-3xl font-black mb-1 text-white">Imposter</h2><p className="text-slate-400 text-sm">Finde den Spion!</p></div>
      <div className="flex-1 overflow-y-auto space-y-6 pb-20">
        <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700 space-y-4">
          <div className="flex justify-between items-center"><span className="font-bold flex items-center gap-2"><Ghost size={18} className="text-purple-400"/> Anzahl Imposter</span><div className="flex items-center gap-3 bg-slate-900 rounded-lg p-1"><button onClick={() => onUpdateSettings({...settings, count: Math.max(1, settings.count - 1)})} className="w-8 h-8 flex items-center justify-center bg-slate-800 rounded hover:bg-slate-700">-</button><span className="font-mono w-4 text-center">{settings.count}</span><button onClick={() => onUpdateSettings({...settings, count: Math.min(players.length - 1, settings.count + 1)})} className="w-8 h-8 flex items-center justify-center bg-slate-800 rounded hover:bg-slate-700" disabled={players.length < 2}>+</button></div></div>
          <div className="flex justify-between items-center"><span className="font-bold flex items-center gap-2"><HelpCircle size={18} className="text-yellow-400"/> Tipp für Imposter?</span><button onClick={() => onUpdateSettings({...settings, hints: !settings.hints})} className={`w-12 h-7 rounded-full p-1 transition-colors ${settings.hints ? 'bg-green-500' : 'bg-slate-600'}`}><div className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${settings.hints ? 'translate-x-5' : ''}`} /></button></div>
        </div>
        <div><h3 className="text-sm font-bold text-slate-400 uppercase mb-2">Kategorien</h3><div className="grid grid-cols-2 gap-2">{Object.values(IMPOSTER_DATA).map(cat => (<button key={cat.id} onClick={() => toggleCategory(cat.id)} className={`p-3 rounded-xl border flex items-center gap-2 transition-all ${categories.includes(cat.id) ? `bg-slate-800 border-${cat.color.split('-')[1]}-500 text-white` : 'bg-slate-800/50 border-transparent text-slate-400'}`}><div className={`p-1.5 rounded-lg bg-gradient-to-br ${cat.color} text-white`}>{cat.icon}</div><span className="text-sm font-bold">{cat.label}</span></button>))}</div></div>
        <div><h3 className="text-sm font-bold text-slate-400 uppercase mb-2">Spieler ({players.length})</h3><form onSubmit={handleSubmit} className="flex gap-2 mb-3"><input type="text" placeholder="Name..." value={name} onChange={(e) => setName(e.target.value)} className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:border-purple-500" /><button type="submit" disabled={!name.trim()} className="bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white rounded-xl px-4"><UserPlus size={20} /></button></form>{error && <p className="text-red-500 text-xs mb-2">{error}</p>}<div className="flex flex-wrap gap-2">{players.map((p, i) => (<div key={i} className="flex items-center gap-2 bg-slate-800 px-3 py-1 rounded-full border border-slate-700"><span className="font-bold text-sm">{p}</span><button onClick={() => onRemovePlayer(i)} className="text-slate-400 hover:text-red-500"><XCircle size={14} /></button></div>))}</div></div>
      </div>
      <button onClick={onStart} disabled={players.length < 3} className="absolute bottom-6 left-6 right-6 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 disabled:opacity-50 font-bold text-xl shadow-lg flex items-center justify-center gap-2"><Play size={24} /> Spiel starten</button>
    </div>
  );
}

function ImposterRevealScreen({ game, players, setGame, onNext, onHome }) {
  const currentPlayer = players[game.currentPlayerIndex];
  const isImposter = game.imposterIndices.includes(game.currentPlayerIndex);
  const toggleReveal = () => { setGame(prev => ({ ...prev, isRevealing: !prev.isRevealing })); };
  return (
    <div className="flex flex-col h-screen p-6 items-center justify-center bg-slate-900 relative">
      <button onClick={onHome} className="absolute top-6 left-6 p-2 text-slate-500 hover:text-white bg-slate-800 rounded-full z-50"><Home size={20} /></button>
      {!game.isRevealing ? (
        <div className="text-center space-y-8 animate-in zoom-in">
          <div className="inline-block p-6 rounded-full bg-slate-800 border border-slate-700 shadow-2xl"><Fingerprint size={64} className="text-purple-500" /></div>
          <div><p className="text-slate-400 uppercase tracking-widest mb-2">Gib das Handy an</p><h2 className="text-4xl font-black text-white">{currentPlayer}</h2></div>
          <button onClick={toggleReveal} className="px-8 py-4 bg-white text-slate-900 rounded-xl font-bold text-xl shadow-lg hover:scale-105 transition-transform">Rolle ansehen</button>
        </div>
      ) : (
        <div className="text-center space-y-8 animate-in fade-in">
          <div>
            <p className="text-slate-400 uppercase tracking-widest mb-4">Deine Rolle</p>
            {isImposter ? (
              <div className="space-y-4">
                <Ghost size={80} className="mx-auto text-red-500 animate-bounce" />
                <h2 className="text-4xl font-black text-red-500">IMPOSTER</h2>
                <p className="text-slate-300">Du kennst das Wort nicht!</p>
                {game.hint && (<div className="mt-4 p-3 bg-red-900/30 rounded-lg border border-red-500/30"><p className="text-xs text-red-300 uppercase font-bold mb-1">Tipp</p><p className="text-lg font-bold text-white">{game.hint}</p></div>)}
              </div>
            ) : (
              <div className="space-y-4">
                <CheckCircle size={80} className="mx-auto text-green-500" />
                <h2 className="text-4xl font-black text-white">{game.secretItem.word}</h2>
                <p className="text-slate-300">Merke dir das Wort!</p>
              </div>
            )}
          </div>
          <button onClick={onNext} className="w-full max-w-xs px-8 py-4 bg-slate-800 border border-slate-600 text-white rounded-xl font-bold text-xl hover:bg-slate-700">Verstanden & Weiter</button>
        </div>
      )}
    </div>
  );
}

function ImposterPreDiscussScreen({ onStart, onHome }) {
  return (
    <div className="flex flex-col h-screen p-6 items-center justify-center bg-slate-900 relative">
      <button onClick={onHome} className="absolute top-6 left-6 p-2 text-slate-500 hover:text-white bg-slate-800 rounded-full z-50"><Home size={20} /></button>
      <div className="text-center space-y-8 animate-in zoom-in">
        <div className="inline-block p-6 rounded-full bg-indigo-900/50 border border-indigo-500/50 shadow-2xl mb-4"><Users size={64} className="text-indigo-400" /></div>
        <div><h2 className="text-3xl font-black text-white mb-2">Alle Rollen verteilt!</h2><p className="text-slate-400">Gebt das Handy in die Mitte.</p></div>
        <button onClick={onStart} className="w-full max-w-xs px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold text-xl shadow-lg hover:scale-105 transition-transform">Runde starten</button>
      </div>
    </div>
  );
}

function ImposterDiscussScreen({ game, onReveal, onHome }) {
  const [timeLeft, setTimeLeft] = useState(game.timeLeft);
  useEffect(() => { const timer = setInterval(() => { setTimeLeft(prev => { if (prev <= 0) return 0; return prev - 1; }); }, 1000); return () => clearInterval(timer); }, []);
  const formatTime = (seconds) => { const m = Math.floor(seconds / 60); const s = seconds % 60; return `${m}:${s < 10 ? '0' : ''}${s}`; };
  return (
    <div className="flex flex-col h-screen p-6 items-center justify-center bg-slate-900 relative">
      <button onClick={onHome} className="absolute top-6 left-6 p-2 text-slate-500 hover:text-white bg-slate-800 rounded-full z-50"><Home size={20} /></button>
      <div className="text-center space-y-12">
        <div><h2 className="text-3xl font-black text-white mb-2">Diskussion!</h2><p className="text-slate-400">Findet den Imposter.</p></div>
        <div className="relative inline-flex items-center justify-center"><div className="absolute inset-0 bg-purple-500 rounded-full blur-xl opacity-20 animate-pulse"></div><div className="text-7xl font-black font-mono text-white relative z-10">{formatTime(timeLeft)}</div></div>
        <button onClick={onReveal} className="w-full max-w-xs px-8 py-4 bg-red-600 text-white rounded-xl font-bold text-xl shadow-lg hover:bg-red-500 transition-colors">Abstimmen / Auflösen</button>
      </div>
    </div>
  );
}

function ImposterResultScreen({ game, players, onHome }) {
  return (
    <div className="flex flex-col h-screen p-6 items-center justify-center bg-slate-900 relative">
      <div className="text-center space-y-8 animate-in zoom-in w-full max-w-md">
        <div className="space-y-2"><p className="text-slate-400 uppercase tracking-widest text-sm">Das Wort war</p><h2 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">{game.secretItem.word}</h2></div>
        <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 w-full">
          <div className="flex items-center justify-center gap-3 mb-4"><Ghost className="text-red-500" size={32} /><h3 className="text-2xl font-bold text-white">Die Imposter</h3></div>
          <div className="space-y-2">{game.imposterIndices.map(idx => (<div key={idx} className="text-xl font-medium text-red-300">{players[idx]}</div>))}</div>
        </div>
        <button onClick={onHome} className="w-full py-4 bg-white text-slate-900 rounded-xl font-bold text-xl shadow-lg hover:scale-105 transition-transform">Zurück zum Menü</button>
      </div>
    </div>
  );
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('home'); 
  
  const [score, setScore] = useState(0);
  const [results, setResults] = useState([]); 
  const [activeWords, setActiveWords] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState(['movies']); 

  const [bombTask, setBombTask] = useState("");

  const [wopPlayers, setWopPlayers] = useState([]);
  const [currentWopPlayer, setCurrentWopPlayer] = useState(null);
  const [wopLevel, setWopLevel] = useState('party'); 
  const [wopCard, setWopCard] = useState(null); 

  const [imposterPlayers, setImposterPlayers] = useState([]);
  const [imposterSettings, setImposterSettings] = useState({ count: 1, hints: false });
  const [imposterCategories, setImposterCategories] = useState(['locations']);
  const [imposterGame, setImposterGame] = useState(null); 

  const [leaderboard, setLeaderboard] = useState([]);
  const [players, setPlayers] = useState([]); 

  useEffect(() => {
    const auth = sessionStorage.getItem('partyApp_auth');
    if (auth === 'true') setIsAuthenticated(true);

    const savedLeaderboard = localStorage.getItem('partyApp_leaderboard');
    const savedPlayers = localStorage.getItem('partyApp_players');
    const savedWopPlayers = localStorage.getItem('partyApp_wop_players');
    const savedImposterPlayers = localStorage.getItem('partyApp_imposter_players');
    
    if (savedLeaderboard) setLeaderboard(JSON.parse(savedLeaderboard));
    if (savedPlayers) setPlayers(JSON.parse(savedPlayers));
    if (savedWopPlayers) setWopPlayers(JSON.parse(savedWopPlayers));
    if (savedImposterPlayers) setImposterPlayers(JSON.parse(savedImposterPlayers));
  }, []);

  const handleLogin = (passwordInput) => {
    if (passwordInput.toLowerCase() === APP_PASSWORD.toLowerCase()) {
      setIsAuthenticated(true);
      sessionStorage.setItem('partyApp_auth', 'true');
      return true;
    }
    return false;
  };

  const saveScore = (playerName) => {
    let newLeaderboard = [...leaderboard];
    const existingIndex = newLeaderboard.findIndex(entry => entry.name === playerName);

    if (existingIndex !== -1) {
      if (score > newLeaderboard[existingIndex].score) {
        newLeaderboard[existingIndex] = { ...newLeaderboard[existingIndex], score: score, date: new Date().toLocaleDateString('de-DE'), categories: selectedCategories };
      } 
    } else {
      const newEntry = { id: Date.now(), name: playerName, score: score, date: new Date().toLocaleDateString('de-DE'), categories: selectedCategories };
      newLeaderboard.push(newEntry);
    }
    newLeaderboard.sort((a, b) => b.score - a.score);
    setLeaderboard(newLeaderboard);
    localStorage.setItem('partyApp_leaderboard', JSON.stringify(newLeaderboard));
    if (!players.includes(playerName)) {
      const newPlayers = [...players, playerName].sort();
      setPlayers(newPlayers);
      localStorage.setItem('partyApp_players', JSON.stringify(newPlayers));
    }
    setCurrentScreen('leaderboard');
  };

  const goHome = () => {
    setCurrentScreen('home');
    setScore(0);
    setResults([]);
    setActiveWords([]);
    setImposterGame(null);
  };

  const startCharadesGame = () => {
    let pool = [];
    selectedCategories.forEach(catId => { if (CATEGORY_DATA[catId]) { pool = [...pool, ...CATEGORY_DATA[catId].words]; } });
    const shuffled = pool.sort(() => 0.5 - Math.random());
    setActiveWords(shuffled);
    setCurrentScreen('prepare');
  };

  const startBombSetup = () => {
    const randomTask = BOMB_TASKS[Math.floor(Math.random() * BOMB_TASKS.length)];
    setBombTask(randomTask);
    setCurrentScreen('bomb-prepare');
  };

  const startWOPSetup = () => { setCurrentScreen('wop-setup'); };
  const addWopPlayer = (name) => { if (!name.trim()) return; const newPlayers = [...wopPlayers, name.trim()]; setWopPlayers(newPlayers); localStorage.setItem('partyApp_wop_players', JSON.stringify(newPlayers)); };
  const removeWopPlayer = (index) => { const newPlayers = wopPlayers.filter((_, i) => i !== index); setWopPlayers(newPlayers); localStorage.setItem('partyApp_wop_players', JSON.stringify(newPlayers)); };
  const goToWopLevelSelect = () => { setCurrentScreen('wop-level-select'); };
  const nextWopTurn = () => { if (wopPlayers.length === 0) return; const randomPlayer = wopPlayers[Math.floor(Math.random() * wopPlayers.length)]; setCurrentWopPlayer(randomPlayer); setCurrentScreen('wop-select'); };
  const pickWOPCard = (type) => { const pool = WOP_LEVELS[wopLevel].data[type]; const randomText = pool[Math.floor(Math.random() * pool.length)]; setWopCard({ type, text: randomText, player: currentWopPlayer, level: WOP_LEVELS[wopLevel] }); setCurrentScreen('wop-card'); };

  const startImposterSetup = () => { setCurrentScreen('imposter-setup'); };
  const addImposterPlayer = (name) => { if (!name.trim()) return; const newPlayers = [...imposterPlayers, name.trim()]; setImposterPlayers(newPlayers); localStorage.setItem('partyApp_imposter_players', JSON.stringify(newPlayers)); };
  const removeImposterPlayer = (index) => { const newPlayers = imposterPlayers.filter((_, i) => i !== index); setImposterPlayers(newPlayers); localStorage.setItem('partyApp_imposter_players', JSON.stringify(newPlayers)); };
  
  const startImposterGame = () => {
    let pool = [];
    imposterCategories.forEach(catId => { if (IMPOSTER_DATA[catId]) { pool = [...pool, ...IMPOSTER_DATA[catId].items]; } });
    const secretItem = pool[Math.floor(Math.random() * pool.length)];
    const totalPlayers = imposterPlayers.length;
    const impostersCount = Math.min(Math.max(1, imposterSettings.count), totalPlayers - 1);
    let indices = Array.from({length: totalPlayers}, (_, i) => i);
    indices.sort(() => Math.random() - 0.5);
    const imposterIndices = indices.slice(0, impostersCount);
    setImposterGame({ secretItem: secretItem, imposterIndices: imposterIndices, currentPlayerIndex: 0, isRevealing: false, phase: 'reveal', timeLeft: 180, hint: imposterSettings.hints ? secretItem.hints[Math.floor(Math.random() * secretItem.hints.length)] : null });
    setCurrentScreen('imposter-reveal');
  };

  const nextImposterReveal = () => {
    if (imposterGame.currentPlayerIndex + 1 >= imposterPlayers.length) {
      setCurrentScreen('imposter-pre-discuss');
    } else {
      setImposterGame(prev => ({ ...prev, currentPlayerIndex: prev.currentPlayerIndex + 1, isRevealing: false }));
    }
  };

  if (!isAuthenticated) return <LoginScreen onLogin={handleLogin} />;

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans selection:bg-pink-500 overflow-hidden">
      {currentScreen !== 'game' && currentScreen !== 'bomb-game' && currentScreen !== 'imposter-reveal' && currentScreen !== 'imposter-discuss' && currentScreen !== 'imposter-pre-discuss' && (
        <div className="absolute top-0 w-full p-4 flex justify-between items-center z-10 pointer-events-none">
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-violet-500">PARTY UP</h1>
          {currentScreen !== 'home' && (<button onClick={goHome} className="pointer-events-auto p-2 bg-slate-800 rounded-full hover:bg-slate-700 transition-colors"><Home size={20} /></button>)}
        </div>
      )}

      {currentScreen === 'home' && <HomeScreen onStartCharades={() => setCurrentScreen('categories')} onStartBomb={startBombSetup} onStartWOP={startWOPSetup} onStartImposter={startImposterSetup} onShowLeaderboard={() => setCurrentScreen('leaderboard')} />}
      {currentScreen === 'categories' && <CategoryScreen selected={selectedCategories} onSelectionChange={setSelectedCategories} onStartGame={startCharadesGame} />}
      {currentScreen === 'prepare' && <PrepareScreen onReady={() => setCurrentScreen('game')} />}
      {currentScreen === 'game' && <GameScreen words={activeWords} onFinish={(finalResults, finalScore) => { setResults(finalResults); setScore(finalScore); setCurrentScreen('result'); }} />}
      {currentScreen === 'result' && <ResultScreen score={score} results={results} knownPlayers={players} onSave={saveScore} onRestart={goHome} />}
      {currentScreen === 'bomb-prepare' && <BombPrepareScreen task={bombTask} onStart={() => setCurrentScreen('bomb-game')} onNewTask={() => setBombTask(BOMB_TASKS[Math.floor(Math.random() * BOMB_TASKS.length)])} onHome={goHome} />}
      {currentScreen === 'bomb-game' && <BombGameScreen task={bombTask} onExplode={() => setCurrentScreen('bomb-boom')} onHome={goHome} />}
      {currentScreen === 'bomb-boom' && <BombBoomScreen onHome={goHome} />}
      {currentScreen === 'wop-setup' && <WOPSetupScreen players={wopPlayers} onAdd={addWopPlayer} onRemove={removeWopPlayer} onNext={goToWopLevelSelect} />}
      {currentScreen === 'wop-level-select' && <WOPLevelSelectScreen currentLevel={wopLevel} setLevel={setWopLevel} onStartGame={nextWopTurn} />}
      {currentScreen === 'wop-select' && <WOPSelectScreen player={currentWopPlayer} level={wopLevel} onChangeLevel={() => setCurrentScreen('wop-level-select')} onSelect={pickWOPCard} />}
      {currentScreen === 'wop-card' && <WOPCardScreen card={wopCard} onBack={() => setCurrentScreen('wop-select')} onNext={nextWopTurn} />}
      {currentScreen === 'imposter-setup' && <ImposterSetupScreen players={imposterPlayers} settings={imposterSettings} categories={imposterCategories} onAddPlayer={addImposterPlayer} onRemovePlayer={removeImposterPlayer} onUpdateSettings={setImposterSettings} onUpdateCategories={setImposterCategories} onStart={startImposterGame} />}
      {currentScreen === 'imposter-reveal' && imposterGame && <ImposterRevealScreen game={imposterGame} players={imposterPlayers} setGame={setImposterGame} onNext={nextImposterReveal} onHome={goHome} />}
      {currentScreen === 'imposter-pre-discuss' && <ImposterPreDiscussScreen onStart={() => setCurrentScreen('imposter-discuss')} onHome={goHome} />}
      {currentScreen === 'imposter-discuss' && imposterGame && <ImposterDiscussScreen game={imposterGame} onReveal={() => setCurrentScreen('imposter-result')} onHome={goHome} />}
      {currentScreen === 'imposter-result' && imposterGame && <ImposterResultScreen game={imposterGame} players={imposterPlayers} onHome={goHome} />}
      {currentScreen === 'leaderboard' && <LeaderboardScreen entries={leaderboard} onBack={goHome} />}
    </div>
  );
}