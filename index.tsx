import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';

// --- Types ---
type Card = {
  id: string;
  front: string;
  back: string;
};

type Deck = {
  id: string;
  title: string;
  icon: string;
  color: string;
  cards: Card[];
};

type View = 'HOME' | 'STUDY' | 'EDIT' | 'CREATE';

// --- Icons (Inline SVGs) ---
const Icons = {
  Plus: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>
  ),
  ArrowLeft: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7M19 12H5"/></svg>
  ),
  Edit: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>
  ),
  Trash: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
  ),
  ChevronRight: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
  ),
  ChevronLeft: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
  ),
  Save: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
  ),
  Image: () => (
     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
  ),
  Shuffle: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 3 21 3 21 8"></polyline><line x1="4" y1="20" x2="21" y2="3"></line><polyline points="21 16 21 21 16 21"></polyline><line x1="15" y1="15" x2="21" y2="21"></line><line x1="4" y1="4" x2="9" y2="9"></line></svg>
  )
};

// --- Initial Data ---
const INITIAL_DECKS: Deck[] = [
  {
    id: '1',
    title: 'Animals',
    icon: '🦁',
    color: 'bg-orange-100 text-orange-800 border-orange-200',
    cards: [
      { id: 'a1', front: 'Dog', back: '🐶 狗' },
      { id: 'a2', front: 'Cat', back: '🐱 貓' },
      { id: 'a3', front: 'Elephant', back: '🐘 大象' },
      { id: 'a4', front: 'Lion', back: '🦁 獅子' },
    ],
  },
  {
    id: '2',
    title: 'Food',
    icon: '🍕',
    color: 'bg-green-100 text-green-800 border-green-200',
    cards: [
      { id: 'f1', front: 'Apple', back: '🍎 蘋果' },
      { id: 'f2', front: 'Bread', back: '🍞 麵包' },
      { id: 'f3', front: 'Milk', back: '🥛 牛奶' },
      { id: 'f4', front: 'Pizza', back: '🍕 比薩' },
    ],
  },
  {
    id: '3',
    title: 'Travel',
    icon: '✈️',
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    cards: [
      { id: 't1', front: 'Train', back: '🚂 火車' },
      { id: 't2', front: 'Plane', back: '✈️ 飛機' },
      { id: 't3', front: 'Hotel', back: '🏨 飯店' },
      { id: 't4', front: 'Ticket', back: '🎟️ 車票' },
    ],
  },
  {
    id: '4',
    title: 'Home',
    icon: '🏠',
    color: 'bg-purple-100 text-purple-800 border-purple-200',
    cards: [
      { id: 'h1', front: 'Bed', back: '🛏️ 床' },
      { id: 'h2', front: 'Chair', back: '🪑 椅子' },
      { id: 'h3', front: 'Table', back: '🔲 桌子' },
      { id: 'h4', front: 'Lamp', back: '💡 燈' },
    ],
  },
];

const COLORS = [
  'bg-red-100 text-red-800 border-red-200',
  'bg-orange-100 text-orange-800 border-orange-200',
  'bg-amber-100 text-amber-800 border-amber-200',
  'bg-green-100 text-green-800 border-green-200',
  'bg-teal-100 text-teal-800 border-teal-200',
  'bg-blue-100 text-blue-800 border-blue-200',
  'bg-indigo-100 text-indigo-800 border-indigo-200',
  'bg-purple-100 text-purple-800 border-purple-200',
  'bg-pink-100 text-pink-800 border-pink-200',
];

const getRandomColor = () => COLORS[Math.floor(Math.random() * COLORS.length)];

// --- Components ---

const CardComponent = ({ card, isFlipped, onClick }: { card: Card; isFlipped: boolean; onClick: () => void }) => {
  // Simple check if back is an image URL
  const isImage = (text: string) => text.match(/\.(jpeg|jpg|gif|png)$/) != null || text.startsWith('http');

  return (
    <div 
      className="relative w-full h-96 cursor-pointer perspective-1000 group"
      onClick={onClick}
    >
      <div 
        className={`w-full h-full relative transition-all duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}
      >
        {/* Front Side */}
        <div className="absolute w-full h-full backface-hidden rounded-3xl bg-white border-2 border-gray-200 shadow-xl flex items-center justify-center p-8">
          <div className="text-center">
             <span className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">English</span>
             <h2 className="text-5xl font-extrabold text-gray-800 break-words">{card.front}</h2>
          </div>
          {/* Removed the bottom-right flip icon as requested */}
        </div>

        {/* Back Side */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180 rounded-3xl bg-indigo-50 border-2 border-indigo-200 shadow-xl flex items-center justify-center p-8">
           <div className="text-center w-full">
             <span className="block text-sm font-bold text-indigo-400 uppercase tracking-widest mb-4">Meaning</span>
             {isImage(card.back) ? (
               <img src={card.back} alt="Meaning" className="max-h-60 mx-auto rounded-lg shadow-md object-contain" />
             ) : (
               <h2 className="text-4xl font-bold text-indigo-900 break-words">{card.back}</h2>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

const App = () => {
  const [decks, setDecks] = useState<Deck[]>(() => {
    const saved = localStorage.getItem('english-app-decks');
    return saved ? JSON.parse(saved) : INITIAL_DECKS;
  });
  const [view, setView] = useState<View>('HOME');
  const [activeDeckId, setActiveDeckId] = useState<string | null>(null);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // For Creating/Editing
  const [editingDeck, setEditingDeck] = useState<Deck | null>(null);

  useEffect(() => {
    localStorage.setItem('english-app-decks', JSON.stringify(decks));
  }, [decks]);

  const activeDeck = decks.find(d => d.id === activeDeckId);

  // Navigation Helpers
  const goHome = () => {
    setView('HOME');
    setActiveDeckId(null);
    setIsFlipped(false);
    setCurrentCardIndex(0);
  };

  const openDeck = (id: string) => {
    setActiveDeckId(id);
    setCurrentCardIndex(0);
    setIsFlipped(false);
    setView('STUDY');
  };

  const startEdit = () => {
    if (activeDeck) {
      setEditingDeck(JSON.parse(JSON.stringify(activeDeck))); // Deep copy
      setView('EDIT');
    }
  };

  const startCreate = () => {
    const newDeck: Deck = {
      id: Date.now().toString(),
      title: '',
      icon: '📚',
      color: getRandomColor(),
      cards: [{ id: Date.now().toString() + '1', front: '', back: '' }]
    };
    setEditingDeck(newDeck);
    setView('CREATE');
  };

  const shuffleDeck = () => {
    if (!activeDeck) return;
    
    // Create a new shuffled array of cards
    const shuffledCards = [...activeDeck.cards];
    for (let i = shuffledCards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledCards[i], shuffledCards[j]] = [shuffledCards[j], shuffledCards[i]];
    }

    // Update the decks state with the shuffled deck
    setDecks(prev => prev.map(d => 
        d.id === activeDeck.id ? { ...d, cards: shuffledCards } : d
    ));
    
    // Reset study state
    setCurrentCardIndex(0);
    setIsFlipped(false);
  };

  const saveDeck = () => {
    if (!editingDeck) return;
    
    // Filter out empty cards
    const cleanCards = editingDeck.cards.filter(c => c.front.trim() || c.back.trim());
    const finalDeck = { ...editingDeck, cards: cleanCards };

    if (!finalDeck.title.trim()) {
        alert("Please give your deck a name!");
        return;
    }

    setDecks(prev => {
      const existing = prev.find(d => d.id === finalDeck.id);
      if (existing) {
        return prev.map(d => d.id === finalDeck.id ? finalDeck : d);
      } else {
        return [...prev, finalDeck];
      }
    });

    // If we were editing the active deck, update the reference
    if (activeDeckId === finalDeck.id) {
        setActiveDeckId(finalDeck.id);
        setView('STUDY');
    } else {
        // If created new, go to home
        goHome();
    }
  };

  const deleteDeck = () => {
      if(confirm("Are you sure you want to delete this entire deck?")) {
          setDecks(prev => prev.filter(d => d.id !== editingDeck?.id));
          goHome();
      }
  }

  // --- Views ---

  if (view === 'HOME') {
    return (
      <div className="min-h-screen p-6 pb-24 max-w-md mx-auto">
        <header className="mb-8 pt-4">
           <h1 className="text-4xl font-black text-gray-800 tracking-tight">English<br/><span className="text-indigo-600">Learner</span></h1>
           <p className="text-gray-500 mt-2">Choose a topic to start learning.</p>
        </header>

        <div className="grid grid-cols-2 gap-4">
          {decks.map(deck => (
            <button
              key={deck.id}
              onClick={() => openDeck(deck.id)}
              className={`aspect-square rounded-3xl p-4 flex flex-col items-start justify-between border-2 transition-transform active:scale-95 hover:shadow-lg ${deck.color} border-opacity-50`}
            >
              <span className="text-4xl">{deck.icon}</span>
              <span className="font-bold text-lg text-left leading-tight">{deck.title}</span>
              <span className="text-xs font-semibold opacity-70">{deck.cards.length} Cards</span>
            </button>
          ))}
        </div>

        <button
          onClick={startCreate}
          className="fixed bottom-8 right-8 w-16 h-16 bg-indigo-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-indigo-700 transition-all hover:scale-105 active:scale-90 z-50"
        >
          <Icons.Plus />
        </button>
      </div>
    );
  }

  if (view === 'STUDY' && activeDeck) {
    const card = activeDeck.cards[currentCardIndex];
    const hasCards = activeDeck.cards.length > 0;

    return (
      <div className="min-h-screen flex flex-col max-w-md mx-auto bg-gray-50">
        {/* Header */}
        <div className="flex items-center justify-between p-6">
          <button onClick={goHome} className="p-2 rounded-full hover:bg-gray-200 text-gray-600">
            <Icons.ArrowLeft />
          </button>
          <h2 className="font-bold text-lg text-gray-800 truncate max-w-[150px]">{activeDeck.title}</h2>
          <div className="flex flex-col gap-2">
            <button onClick={startEdit} className="p-2 rounded-full hover:bg-gray-200 text-indigo-600">
                <Icons.Edit />
            </button>
            <button onClick={shuffleDeck} className="p-2 rounded-full hover:bg-gray-200 text-indigo-600" title="Shuffle Deck">
                <Icons.Shuffle />
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 pb-12">
          {hasCards ? (
            <>
                <CardComponent 
                    card={card} 
                    isFlipped={isFlipped} 
                    onClick={() => setIsFlipped(!isFlipped)} 
                />

                {/* Controls */}
                <div className="flex items-center justify-between w-full mt-12 px-4">
                    <button 
                        disabled={currentCardIndex === 0}
                        onClick={() => {
                            setIsFlipped(false);
                            setTimeout(() => setCurrentCardIndex(c => c - 1), 150);
                        }}
                        className={`p-4 rounded-full ${currentCardIndex === 0 ? 'text-gray-300' : 'text-indigo-600 bg-white shadow-lg hover:bg-indigo-50'}`}
                    >
                        <Icons.ChevronLeft />
                    </button>
                    
                    <span className="font-bold text-gray-400 font-mono">
                        {currentCardIndex + 1} / {activeDeck.cards.length}
                    </span>

                    <button 
                        disabled={currentCardIndex === activeDeck.cards.length - 1}
                        onClick={() => {
                            setIsFlipped(false);
                            setTimeout(() => setCurrentCardIndex(c => c + 1), 150);
                        }}
                        className={`p-4 rounded-full ${currentCardIndex === activeDeck.cards.length - 1 ? 'text-gray-300' : 'text-indigo-600 bg-white shadow-lg hover:bg-indigo-50'}`}
                    >
                        <Icons.ChevronRight />
                    </button>
                </div>
            </>
          ) : (
            <div className="text-center text-gray-500">
                <p>This deck is empty!</p>
                <button onClick={startEdit} className="mt-4 text-indigo-600 font-bold underline">Add cards</button>
            </div>
          )}
        </div>
      </div>
    );
  }

  if ((view === 'EDIT' || view === 'CREATE') && editingDeck) {
    const addCard = () => {
      setEditingDeck(prev => {
          if(!prev) return null;
          return {
              ...prev,
              cards: [...prev.cards, { id: Date.now().toString(), front: '', back: '' }]
          }
      });
    };

    const updateCard = (id: string, field: 'front' | 'back', value: string) => {
        setEditingDeck(prev => {
            if(!prev) return null;
            return {
                ...prev,
                cards: prev.cards.map(c => c.id === id ? { ...c, [field]: value } : c)
            };
        });
    };

    const removeCard = (id: string) => {
        setEditingDeck(prev => {
            if(!prev) return null;
            return {
                ...prev,
                cards: prev.cards.filter(c => c.id !== id)
            };
        });
    };

    return (
      <div className="min-h-screen flex flex-col bg-white max-w-md mx-auto">
         <div className="sticky top-0 z-10 bg-white/90 backdrop-blur-sm border-b border-gray-100 p-4 flex items-center justify-between">
             <button onClick={view === 'CREATE' ? goHome : () => openDeck(editingDeck.id)} className="text-gray-500 hover:text-gray-800">Cancel</button>
             <h2 className="font-bold text-gray-800">{view === 'CREATE' ? 'New Deck' : 'Edit Deck'}</h2>
             <button onClick={saveDeck} className="text-indigo-600 font-bold hover:text-indigo-800">Save</button>
         </div>

         <div className="flex-1 overflow-y-auto p-6">
             <div className="mb-8">
                 <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Topic Name</label>
                 <input 
                    type="text"
                    value={editingDeck.title}
                    onChange={(e) => setEditingDeck({ ...editingDeck, title: e.target.value })}
                    className="w-full text-2xl font-bold border-b-2 border-gray-200 focus:border-indigo-500 outline-none py-2 bg-transparent placeholder-gray-300 text-black"
                    placeholder="e.g. Technology"
                    autoFocus={view === 'CREATE'}
                 />
             </div>

             <div className="space-y-6">
                <label className="block text-xs font-bold text-gray-400 uppercase">Cards ({editingDeck.cards.length})</label>
                {editingDeck.cards.map((card, index) => (
                    <div key={card.id} className="flex flex-col gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100 relative group">
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-gray-300 w-6">Q</span>
                            <input 
                                className="flex-1 bg-white border border-gray-200 rounded-md px-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none text-black"
                                placeholder="English Word"
                                value={card.front}
                                onChange={(e) => updateCard(card.id, 'front', e.target.value)}
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-gray-300 w-6">A</span>
                            <input 
                                className="flex-1 bg-white border border-gray-200 rounded-md px-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none text-black"
                                placeholder="Translation or Image URL"
                                value={card.back}
                                onChange={(e) => updateCard(card.id, 'back', e.target.value)}
                            />
                        </div>
                        <button 
                            onClick={() => removeCard(card.id)}
                            className="absolute -top-2 -right-2 bg-white text-red-400 hover:text-red-600 shadow-sm border border-gray-100 rounded-full p-1"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                        </button>
                    </div>
                ))}
             </div>

             <button 
                onClick={addCard}
                className="w-full mt-8 py-4 rounded-xl border-2 border-dashed border-gray-300 text-gray-400 font-bold flex items-center justify-center gap-2 hover:border-indigo-300 hover:text-indigo-500 hover:bg-indigo-50 transition-colors"
             >
                <Icons.Plus /> Add Card
             </button>

             {view === 'EDIT' && (
                 <div className="mt-12 pt-6 border-t border-gray-100">
                     <button onClick={deleteDeck} className="w-full py-3 text-red-500 font-semibold text-sm hover:bg-red-50 rounded-lg">
                         Delete Deck
                     </button>
                 </div>
             )}
         </div>
      </div>
    );
  }

  return null;
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);