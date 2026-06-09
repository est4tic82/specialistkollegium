import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  BookOpen, 
  Stethoscope, 
  Presentation,
  CalendarDays,
  ListTodo,
  Lightbulb,
  RotateCcw
} from 'lucide-react';

const ROUTINES_DATA = [
  {
    id: 'morning',
    title: 'Dimineața (Raport)',
    icon: '☀️',
    tasks: [
      { id: 'm1', text: 'Ajungi mai devreme cu 10-15 minute.', highlight: false },
      { id: 'm2', text: 'Deschizi calculatorul și pregătești raportul în avans.', highlight: false },
      { id: 'm3', text: 'Ai la tine carnetul de notițe pentru raport și rond.', highlight: false }
    ]
  },
  {
    id: 'pre-consultation',
    title: 'Înainte de Consultație',
    icon: '🩺',
    tasks: [
      { id: 'c1', text: 'Citești istoricul medical în jurnal.', highlight: false },
      { id: 'c2', text: 'Verifici lista de medicamente.', highlight: true },
      { id: 'c3', text: 'Analizezi radiografiile înainte de a vedea pacientul.', highlight: false },
      { id: 'c4', text: 'Formulezi o ipoteză de lucru primară.', highlight: false }
    ]
  },
  {
    id: 'sbar',
    title: 'Consult specialist (SBAR)',
    icon: '📱',
    tasks: [
      { id: 's1', text: 'Ai analizat cazul singur înainte.', highlight: false },
      { id: 's2', text: 'Ești obiectiv, nu încerci să "conduci" decizia specialistului.', highlight: false },
      { id: 's3', text: 'Folosești structura SBAR.', highlight: true },
      { id: 's4', text: 'Pui o întrebare clară specialistului.', highlight: false }
    ]
  },
  {
    id: 'end-of-day',
    title: 'La Sfârșitul Zilei',
    icon: '🌙',
    tasks: [
      { id: 'e1', text: 'Semnezi jurnalele, remiterile și lab-urile.', highlight: true },
      { id: 'e2', text: 'Analizezi programul pentru a doua zi.', highlight: false },
      { id: 'e3', text: 'Citești în avans despre cazurile programate.', highlight: false }
    ]
  }
];

const ON_CALL_ROUTINES_DATA = [
  {
    id: 'jour-prep',
    title: 'Pregătire & Secție',
    icon: '🎒',
    tasks: [
      { id: 'oc_p1', text: 'Revizuiești statusul pacienților internați pe secție.', highlight: false },
      { id: 'oc_p2', text: 'Clarifici comunicarea cu asistentele de secție (avdelnings-ssk).', highlight: false },
      { id: 'oc_p3', text: 'Te asiguri că ai acces rapid la echipamentul de urgență (ex. fibroscop).', highlight: false }
    ]
  },
  {
    id: 'jour-clinical',
    title: 'Pacient în Urgență',
    icon: '🏥',
    tasks: [
      { id: 'oc_c1', text: 'Faci mereu evaluarea căilor respiratorii (Luftvägsbedömning).', highlight: true },
      { id: 'oc_c2', text: 'Evaluezi imagistica disponibilă înainte de a interveni.', highlight: false },
      { id: 'oc_c3', text: 'Formulezi o ipoteză de lucru înainte de a cere ajutor.', highlight: true }
    ]
  },
  {
    id: 'jour-consult',
    title: 'Contactare Bakjour (BJ)',
    icon: '📞',
    tasks: [
      { id: 'oc_b1', text: 'Nu te blochezi în stres: dacă ai depășit limita de competență, suni.', highlight: false },
      { id: 'oc_b2', text: 'Structura prezentării cazului este strict SBAR.', highlight: true },
      { id: 'oc_b3', text: 'Urmezi și documentezi exact reomandările primite de la BJ.', highlight: false }
    ]
  }
];

const CALENDAR_DATA = [
  {
    id: 'w1-2',
    weeks: 'Săptămâna 1 - 2',
    date: '5 Feb – 18 Feb',
    title: 'Fundamente și Comunicare',
    color: 'bg-[#007AFF]',
    theory: 'Ghiduri infecții OMF, Antibiotice, SBAR.',
    clinic: 'Structurarea rapoartelor folosind SBAR. Note pe hârtie.',
  },
  {
    id: 'w3-4',
    weeks: 'Săptămâna 3 - 4',
    date: '19 Feb – 4 Mar',
    title: 'Anticoagulante și Bază',
    color: 'bg-[#FF3B30]',
    theory: 'Management anticoagulante, competențe MAL OMF.',
    clinic: 'Instruire Anticoagulante (Sayf).',
    presentation: 'Caz complex cu tratament anticoagulant (fără text pe slide, contact vizual).'
  },
  {
    id: 'w5-6',
    weeks: 'Săptămâna 5 - 6',
    date: '5 Mar – 18 Mar',
    title: 'Căi Respiratorii și Gărzi',
    color: 'bg-[#34C759]',
    theory: 'Evaluare căi respiratorii, anatomie urgențe.',
    clinic: 'Instruire Fibroscopie (JA/AA), aplicare în garda primară.'
  },
  {
    id: 'w7-8',
    weeks: 'Săptămâna 7 - 8',
    date: '19 Mar – 1 Apr',
    title: 'Radiologie Odontologică',
    color: 'bg-[#AF52DE]',
    theory: 'Interpretare radiografii, CBCT, patologii.',
    clinic: 'Revizuire Radiologie (Anna Borg). Bazează-te pe propria evaluare.',
    presentation: 'Corelație clinico-radiologică (infecție sau chist).'
  },
  {
    id: 'w9-10',
    weeks: 'Săptămâna 9 - 10',
    date: '2 Apr – 15 Apr',
    title: 'Oncologie și Patologie',
    color: 'bg-[#FF9500]',
    theory: 'Ghiduri tumori benigne/maligne OMF.',
    clinic: 'Lucru secția 14. Comunicare clară cu TSK în stres.'
  },
  {
    id: 'w11-12',
    weeks: 'Săptămâna 11 - 12',
    date: '16 Apr – 29 Apr',
    title: 'Cercetare și Consolidare',
    color: 'bg-[#5AC8FA]',
    theory: 'Recapitulare obiective Målbeskrivning. Legătură clinică-știință.',
    clinic: 'Aprofundare proceduri autonome.',
    presentation: 'Articol științific (Journal Club) - tumori.'
  },
  {
    id: 'w13-14',
    weeks: 'Săptămâna 13 - 14',
    date: '30 Apr – 13 Mai',
    title: 'Pregătire Examinare',
    color: 'bg-[#FF2D55]',
    theory: 'Aprofundare zone nesigure.',
    clinic: 'Auto-evaluare stres redus, documentare înainte de decizii.',
    presentation: 'Caz clinic cap-coadă, gestionare complicații.'
  }
];

const IosToggle = ({ checked, onChange }) => (
  <div 
    onClick={onChange}
    className={`w-14 h-8 rounded-full flex items-center p-1 transition-colors duration-300 cursor-pointer ${
      checked ? 'bg-[#34C759]' : 'bg-[#E5E5EA]'
    }`}
  >
    <div 
      className={`w-6 h-6 bg-white rounded-full shadow-sm transform transition-transform duration-300 ${
        checked ? 'translate-x-6' : 'translate-x-0'
      }`}
    />
  </div>
);

const IosListGroup = ({ title, icon, children }) => (
  <div className="mb-6">
    <div className="px-5 mb-2 flex items-center space-x-2">
      <span className="text-xl">{icon}</span>
      <h2 className="text-[#3A3A3C] font-semibold text-[15px] uppercase tracking-wide">{title}</h2>
    </div>
    <div className="bg-white mx-4 rounded-xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-100">
      {children}
    </div>
  </div>
);

const IosListItem = ({ children }) => (
  <div className="flex items-center justify-between p-4 active:bg-gray-50 transition-colors">
    {children}
  </div>
);

const RoutinesTab = () => {
  const [tasks, setTasks] = useState({});
  const [activeSegment, setActiveSegment] = useState('daily'); // 'daily' or 'onCall'

  useEffect(() => {
    const saved = localStorage.getItem('ios_omf_routines');
    if (saved) {
      setTasks(JSON.parse(saved));
    }
  }, []);

  const toggleTask = (taskId) => {
    const newTasks = { ...tasks, [taskId]: !tasks[taskId] };
    setTasks(newTasks);
    localStorage.setItem('ios_omf_routines', JSON.stringify(newTasks));
  };

  const resetTasks = () => {
    setTasks({});
    localStorage.removeItem('ios_omf_routines');
  };

  // Select which data to show based on the active tab
  const currentData = activeSegment === 'daily' ? ROUTINES_DATA : ON_CALL_ROUTINES_DATA;

  return (
    <div className="pb-24 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="px-4 mb-4 mt-4">
        <h1 className="text-3xl font-bold text-black tracking-tight">Rutine</h1>
        
        {/* iOS Segmented Control */}
        <div className="flex bg-[#E5E5EA] p-1 rounded-[9px] mt-4 shadow-inner">
          <button 
            onClick={() => setActiveSegment('daily')}
            className={`flex-1 py-1.5 text-[14px] font-semibold rounded-md transition-all duration-200 ${
              activeSegment === 'daily' 
                ? 'bg-white text-black shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.12)]' 
                : 'text-[#8E8E93] hover:text-[#3A3A3C]'
            }`}
          >
            Zilnice
          </button>
          <button 
            onClick={() => setActiveSegment('onCall')}
            className={`flex-1 py-1.5 text-[14px] font-semibold rounded-md transition-all duration-200 ${
              activeSegment === 'onCall' 
                ? 'bg-white text-black shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.12)]' 
                : 'text-[#8E8E93] hover:text-[#3A3A3C]'
            }`}
          >
            De Gardă
          </button>
        </div>
      </div>

      <div className="animate-in fade-in duration-300" key={activeSegment}>
        {currentData.map((group) => (
          <IosListGroup key={group.id} title={group.title} icon={group.icon}>
            {group.tasks.map((task) => (
              <IosListItem key={task.id}>
                <div className="flex-1 pr-4">
                  <span className={`text-[17px] leading-snug transition-all duration-300 ${task.highlight ? 'font-semibold text-black' : 'text-[#1C1C1E]'} ${tasks[task.id] ? 'opacity-40' : ''}`}>
                    {task.text}
                  </span>
                </div>
                <IosToggle 
                  checked={!!tasks[task.id]} 
                  onChange={() => toggleTask(task.id)} 
                />
              </IosListItem>
            ))}
          </IosListGroup>
        ))}
      </div>

      <div className="px-4 mt-8 mb-12">
        <button 
          onClick={resetTasks}
          className="w-full bg-white text-[#FF3B30] font-semibold text-[17px] py-3.5 rounded-xl flex items-center justify-center active:bg-gray-100 transition-colors shadow-sm border border-gray-100"
        >
          <RotateCcw className="w-5 h-5 mr-2" />
          Resetează bifele
        </button>
      </div>
    </div>
  );
};

const CalendarTab = () => {
  const [completedTasks, setCompletedTasks] = useState({});

  useEffect(() => {
    const saved = localStorage.getItem('ios_omf_calendar_tasks_v2');
    if (saved) {
      setCompletedTasks(JSON.parse(saved));
    }
  }, []);

  const toggleTask = (weekId, taskType) => {
    const taskId = `${weekId}-${taskType}`;
    const newCompleted = { ...completedTasks, [taskId]: !completedTasks[taskId] };
    setCompletedTasks(newCompleted);
    localStorage.setItem('ios_omf_calendar_tasks_v2', JSON.stringify(newCompleted));
  };

  const completedWeeksCount = CALENDAR_DATA.filter(item => {
    const isTheoryDone = completedTasks[`${item.id}-theory`];
    const isClinicDone = completedTasks[`${item.id}-clinic`];
    const isPresDone = item.presentation ? completedTasks[`${item.id}-presentation`] : true;
    return isTheoryDone && isClinicDone && isPresDone;
  }).length;

  return (
    <div className="pb-24 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="px-4 mb-6 mt-4 bg-[#F2F2F7]/90 sticky top-0 backdrop-blur-md pb-4 z-10 pt-2 border-b border-gray-200">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-black tracking-tight">Calendar</h1>
            <p className="text-[#8E8E93] mt-1 text-sm">Plan bi-săptămânal ST OMF</p>
          </div>
          <div className="mb-1 text-xs font-semibold text-[#007AFF] bg-blue-50 px-2.5 py-1.5 rounded-lg shadow-sm border border-blue-100">
            {completedWeeksCount} / {CALENDAR_DATA.length} săptămâni
          </div>
        </div>
      </div>

      <div className="px-4 space-y-4 mt-4">
        {CALENDAR_DATA.map((item) => {
          const isTheoryDone = !!completedTasks[`${item.id}-theory`];
          const isClinicDone = !!completedTasks[`${item.id}-clinic`];
          const isPresDone = item.presentation ? !!completedTasks[`${item.id}-presentation`] : true;
          const isWeekDone = isTheoryDone && isClinicDone && isPresDone;
          
          return (
            <div 
              key={item.id} 
              className={`rounded-2xl p-4 shadow-sm relative overflow-hidden transition-all duration-300 border ${
                isWeekDone 
                  ? 'bg-gray-100 border-gray-200 opacity-70 scale-[0.99]' 
                  : 'bg-white border-transparent'
              }`}
            >
              {/* Accent Line */}
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 transition-colors ${isWeekDone ? 'bg-gray-300' : item.color}`}></div>
              
              <div className="pl-2">
                <div className="flex justify-between items-start mb-3 border-b border-gray-100 pb-3">
                  <div className="pr-2">
                    <div className="flex items-center space-x-2">
                      <span className={`text-xs font-bold uppercase tracking-wider transition-colors ${isWeekDone ? 'text-gray-500' : item.color.replace('bg-', 'text-')}`}>
                        {item.weeks}
                      </span>
                      <span className="text-[#8E8E93] text-[10px] font-medium bg-gray-200 px-1.5 py-0.5 rounded-md">{item.date}</span>
                    </div>
                    {/* Removed line-through here */}
                    <h3 className={`text-[19px] font-bold leading-tight mt-1 transition-all ${isWeekDone ? 'text-gray-500' : 'text-black'}`}>
                      {item.title}
                    </h3>
                  </div>
                  
                  <div className="flex-shrink-0 mt-1 transition-transform">
                    {isWeekDone ? (
                      <CheckCircle2 className="w-7 h-7 text-[#34C759] fill-[#34C759]/20" />
                    ) : (
                      <Circle className="w-7 h-7 text-[#E5E5EA]" />
                    )}
                  </div>
                </div>

                <div className="space-y-1 mt-2">
                  {/* Theory */}
                  <div 
                    onClick={() => toggleTask(item.id, 'theory')}
                    className="flex items-start justify-between p-2 -mx-2 rounded-xl cursor-pointer transition-colors active:bg-gray-100"
                  >
                    <div className="flex items-start pr-3">
                      <BookOpen className={`w-4 h-4 mt-0.5 mr-2 flex-shrink-0 ${isTheoryDone ? 'text-gray-400' : 'text-[#8E8E93]'}`} />
                      {/* Removed line-through here */}
                      <p className={`text-[15px] leading-snug ${isTheoryDone ? 'text-gray-400' : 'text-[#3A3A3C]'}`}>
                        <strong className={isTheoryDone ? 'text-gray-500' : 'text-black'}>Teorie:</strong> {item.theory}
                      </p>
                    </div>
                    <div className="flex-shrink-0 mt-0.5">
                       {isTheoryDone ? <CheckCircle2 className="w-5 h-5 text-[#34C759]" /> : <Circle className="w-5 h-5 text-[#C7C7CC]" />}
                    </div>
                  </div>

                  {/* Clinic */}
                  <div 
                    onClick={() => toggleTask(item.id, 'clinic')}
                    className="flex items-start justify-between p-2 -mx-2 rounded-xl cursor-pointer transition-colors active:bg-gray-100"
                  >
                    <div className="flex items-start pr-3">
                      <Stethoscope className={`w-4 h-4 mt-0.5 mr-2 flex-shrink-0 ${isClinicDone ? 'text-gray-400' : 'text-[#8E8E93]'}`} />
                      {/* Removed line-through here */}
                      <p className={`text-[15px] leading-snug ${isClinicDone ? 'text-gray-400' : 'text-[#3A3A3C]'}`}>
                        <strong className={isClinicDone ? 'text-gray-500' : 'text-black'}>Clinică:</strong> {item.clinic}
                      </p>
                    </div>
                    <div className="flex-shrink-0 mt-0.5">
                       {isClinicDone ? <CheckCircle2 className="w-5 h-5 text-[#34C759]" /> : <Circle className="w-5 h-5 text-[#C7C7CC]" />}
                    </div>
                  </div>
                  
                  {/* Presentation (Optional) */}
                  {item.presentation && (
                    <div 
                      onClick={() => toggleTask(item.id, 'presentation')}
                      className={`flex items-start justify-between p-3 rounded-xl mt-2 cursor-pointer transition-colors active:scale-[0.98] ${isPresDone ? 'bg-gray-200/50' : 'bg-[#F2F2F7]'}`}
                    >
                      <div className="flex items-start pr-3">
                        <Presentation className={`w-4 h-4 mt-0.5 mr-2 flex-shrink-0 ${isPresDone ? 'text-gray-400' : 'text-[#007AFF]'}`} />
                        <div>
                          <p className={`text-[13px] font-bold uppercase tracking-wide mb-0.5 ${isPresDone ? 'text-gray-500' : 'text-[#007AFF]'}`}>Prezentare</p>
                          {/* Removed line-through here */}
                          <p className={`text-[14px] font-medium leading-snug ${isPresDone ? 'text-gray-500' : 'text-black'}`}>{item.presentation}</p>
                        </div>
                      </div>
                      <div className="flex-shrink-0 self-center">
                         {isPresDone ? <CheckCircle2 className="w-5 h-5 text-[#34C759]" /> : <Circle className="w-5 h-5 text-[#C7C7CC]" />}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const TipsTab = () => (
  <div className="pb-24 animate-in fade-in slide-in-from-bottom-4 duration-300">
    <div className="px-4 mb-6 mt-4">
      <h1 className="text-3xl font-bold text-black tracking-tight">Studieteknik</h1>
      <p className="text-[#8E8E93] mt-1 text-sm">Sfaturi pentru învățare eficientă.</p>
    </div>

    <div className="px-4 space-y-4">
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
        <div className="w-10 h-10 bg-[#FF9500]/10 rounded-xl flex items-center justify-center mb-3 text-[#FF9500]">
          <span className="font-bold text-lg">01</span>
        </div>
        <h3 className="font-semibold text-[17px] mb-1">Blocuri de Timp</h3>
        <p className="text-[#8E8E93] leading-snug text-[15px]">Alocă 30-45 minute în fiecare seară sau în perioade liniștite din gardă strict pentru citit teorie. Nu lăsa pe weekend.</p>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
        <div className="w-10 h-10 bg-[#34C759]/10 rounded-xl flex items-center justify-center mb-3 text-[#34C759]">
          <span className="font-bold text-lg">02</span>
        </div>
        <h3 className="font-semibold text-[17px] mb-1">Notițe Standardizate</h3>
        <p className="text-[#8E8E93] leading-snug text-[15px]">Fă un șablon pentru patologii: Definiție, Simptome, Diagnostic, Tratament, Complicații. Ușor de revizuit târziu.</p>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
        <div className="w-10 h-10 bg-[#007AFF]/10 rounded-xl flex items-center justify-center mb-3 text-[#007AFF]">
          <span className="font-bold text-lg">03</span>
        </div>
        <h3 className="font-semibold text-[17px] mb-1">Reflecție Post-Gardă</h3>
        <p className="text-[#8E8E93] leading-snug text-[15px]">După o gardă grea, întreabă-te: "Ce nu am știut azi?" și caută răspunsul a doua zi. Construiește competența organic.</p>
      </div>
    </div>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState('routines');

  return (
    <div className="min-h-screen bg-[#F2F2F7] font-sans selection:bg-[#007AFF]/20 pb-safe">
      
      {/* Dynamic Tab Content */}
      <div className="pt-2">
        {activeTab === 'routines' && <RoutinesTab />}
        {activeTab === 'calendar' && <CalendarTab />}
        {activeTab === 'tips' && <TipsTab />}
      </div>

      {/* iOS Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#F8F8F8]/90 backdrop-blur-xl border-t border-gray-200 pb-safe pt-2 px-6 flex justify-around items-center z-50">
        <button 
          onClick={() => setActiveTab('routines')}
          className={`flex flex-col items-center p-2 transition-colors ${activeTab === 'routines' ? 'text-[#007AFF]' : 'text-[#8E8E93]'}`}
        >
          <ListTodo className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-medium">Rutine</span>
        </button>
        
        <button 
          onClick={() => setActiveTab('calendar')}
          className={`flex flex-col items-center p-2 transition-colors ${activeTab === 'calendar' ? 'text-[#007AFF]' : 'text-[#8E8E93]'}`}
        >
          <CalendarDays className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-medium">Calendar</span>
        </button>
        
        <button 
          onClick={() => setActiveTab('tips')}
          className={`flex flex-col items-center p-2 transition-colors ${activeTab === 'tips' ? 'text-[#007AFF]' : 'text-[#8E8E93]'}`}
        >
          <Lightbulb className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-medium">Studieteknik</span>
        </button>
      </div>
    </div>
  );
}