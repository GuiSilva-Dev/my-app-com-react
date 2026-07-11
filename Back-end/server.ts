import express, { Request, Response } from 'express';
import cors from 'cors';
import axios from 'axios';
import fs from 'fs';
import path from 'path';

const app = express();
const PORT = 5000;

// --- Middlewares ---
app.use(cors());
app.use(express.json());

// =============================================
// HISTÓRICO DE TREINOS (persistido em arquivo)
// =============================================

interface HistoryEntry {
    date: string;
    exercise_id: number;
    exercise_name: string;
    category: string;
    weight: number;
    reps: number;
    sets: number;
}

const HISTORY_FILE = path.join(__dirname, 'history.json');

function loadHistory(): HistoryEntry[] {
    try {
        return JSON.parse(fs.readFileSync(HISTORY_FILE, 'utf-8'));
    } catch {
        return [];
    }
}

function saveHistory(entries: HistoryEntry[]) {
    fs.writeFileSync(HISTORY_FILE, JSON.stringify(entries, null, 2));
}

let history: HistoryEntry[] = loadHistory();

// =============================================
// DADOS MOCK (em memória)
// =============================================

const categories = [
    { slug: "peito", icon: "Dumbbell", color: "#3b82f6", name: "Peito", count: 4 },
    { slug: "costas", icon: "Shield", color: "#8b5cf6", name: "Costas", count: 3 },
    { slug: "pernas", icon: "Footprints", color: "#22c55e", name: "Pernas", count: 4 },
    { slug: "ombros", icon: "Mountain", color: "#f59e0b", name: "Ombros", count: 3 },
    { slug: "biceps", icon: "Zap", color: "#ef4444", name: "Bíceps", count: 2 },
    { slug: "triceps", icon: "Flame", color: "#ec4899", name: "Tríceps", count: 2 },
    { slug: "abdomen", icon: "Activity", color: "#14b8a6", name: "Abdômen", count: 3 },
    { slug: "cardio", icon: "Heart", color: "#f43f5e", name: "Cardio", count: 2 },
];

const exercises = [
    // Peito
    { id: 1, name: "Supino Reto", category: "peito", difficulty: "intermediario", muscles: ["Peitoral Maior", "Tríceps"], duration_min: 12, calories: 95, sets: 4, reps: 10, image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400" },
    { id: 2, name: "Supino Inclinado", category: "peito", difficulty: "intermediario", muscles: ["Peitoral Superior", "Deltóide"], duration_min: 10, calories: 80, sets: 3, reps: 12, image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400" },
    { id: 3, name: "Crucifixo com Halteres", category: "peito", difficulty: "iniciante", muscles: ["Peitoral Maior"], duration_min: 8, calories: 60, sets: 3, reps: 12, image: "https://images.unsplash.com/photo-1534368959876-26bf04f2c947?w=400" },
    { id: 4, name: "Flexão de Braço", category: "peito", difficulty: "iniciante", muscles: ["Peitoral", "Tríceps", "Core"], duration_min: 6, calories: 50, sets: 3, reps: 15, image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=400" },
    // Costas
    { id: 5, name: "Puxada Frontal", category: "costas", difficulty: "intermediario", muscles: ["Latíssimo", "Bíceps"], duration_min: 10, calories: 85, sets: 4, reps: 10, image: "https://images.unsplash.com/photo-1603287681836-b174ce5074c2?w=400" },
    { id: 6, name: "Remada Curvada", category: "costas", difficulty: "avancado", muscles: ["Trapézio", "Latíssimo", "Bíceps"], duration_min: 12, calories: 100, sets: 4, reps: 8, image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=400" },
    { id: 7, name: "Pullover", category: "costas", difficulty: "iniciante", muscles: ["Latíssimo", "Peitoral"], duration_min: 8, calories: 55, sets: 3, reps: 12, image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400" },
    // Pernas
    { id: 8, name: "Agachamento Livre", category: "pernas", difficulty: "avancado", muscles: ["Quadríceps", "Glúteos", "Core"], duration_min: 15, calories: 130, sets: 4, reps: 8, image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400" },
    { id: 9, name: "Leg Press 45°", category: "pernas", difficulty: "intermediario", muscles: ["Quadríceps", "Glúteos"], duration_min: 12, calories: 110, sets: 4, reps: 10, image: "https://images.unsplash.com/photo-1434608519344-49d77a699e1d?w=400" },
    { id: 10, name: "Extensão de Pernas", category: "pernas", difficulty: "iniciante", muscles: ["Quadríceps"], duration_min: 8, calories: 60, sets: 3, reps: 12, image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400" },
    { id: 11, name: "Stiff", category: "pernas", difficulty: "intermediario", muscles: ["Posterior", "Glúteos"], duration_min: 10, calories: 90, sets: 3, reps: 10, image: "https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?w=400" },
    // Ombros
    { id: 12, name: "Desenvolvimento Militar", category: "ombros", difficulty: "intermediario", muscles: ["Deltóide Anterior", "Tríceps"], duration_min: 10, calories: 80, sets: 4, reps: 10, image: "https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?w=400" },
    { id: 13, name: "Elevação Lateral", category: "ombros", difficulty: "iniciante", muscles: ["Deltóide Lateral"], duration_min: 8, calories: 50, sets: 3, reps: 15, image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400" },
    { id: 14, name: "Elevação Frontal", category: "ombros", difficulty: "iniciante", muscles: ["Deltóide Anterior"], duration_min: 6, calories: 40, sets: 3, reps: 12, image: "https://images.unsplash.com/photo-1581009137042-c552e485697a?w=400" },
    // Bíceps
    { id: 15, name: "Rosca Direta", category: "biceps", difficulty: "iniciante", muscles: ["Bíceps"], duration_min: 8, calories: 55, sets: 3, reps: 12, image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400" },
    { id: 16, name: "Rosca Martelo", category: "biceps", difficulty: "iniciante", muscles: ["Bíceps", "Braquial"], duration_min: 8, calories: 50, sets: 3, reps: 12, image: "https://images.unsplash.com/photo-1534368959876-26bf04f2c947?w=400" },
    // Tríceps
    { id: 17, name: "Tríceps Pulley", category: "triceps", difficulty: "iniciante", muscles: ["Tríceps"], duration_min: 8, calories: 50, sets: 3, reps: 12, image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=400" },
    { id: 18, name: "Tríceps Francês", category: "triceps", difficulty: "intermediario", muscles: ["Tríceps"], duration_min: 8, calories: 55, sets: 3, reps: 10, image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400" },
    // Abdômen
    { id: 19, name: "Abdominal Crunch", category: "abdomen", difficulty: "iniciante", muscles: ["Reto Abdominal"], duration_min: 6, calories: 40, sets: 3, reps: 20, image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400" },
    { id: 20, name: "Prancha", category: "abdomen", difficulty: "intermediario", muscles: ["Core", "Reto Abdominal"], duration_min: 5, calories: 35, sets: 3, reps: "60s", image: "https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=400" },
    { id: 21, name: "Elevação de Pernas", category: "abdomen", difficulty: "intermediario", muscles: ["Abdominal Inferior"], duration_min: 6, calories: 45, sets: 3, reps: 15, image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400" },
    // Cardio
    { id: 22, name: "Esteira (HIIT)", category: "cardio", difficulty: "avancado", muscles: ["Corpo Inteiro"], duration_min: 20, calories: 250, sets: 1, reps: "20min", image: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=400" },
    { id: 23, name: "Pular Corda", category: "cardio", difficulty: "intermediario", muscles: ["Panturrilha", "Core"], duration_min: 15, calories: 180, sets: 3, reps: "3min", image: "https://images.unsplash.com/photo-1434608519344-49d77a699e1d?w=400" },
];

// Estado em memória para o treino de hoje
let todayWorkout = {
    id: 1,
    title: "Treino A — Peito e Tríceps",
    focus: "Peito, Tríceps",
    date: new Date().toISOString().slice(0, 10),
    total_count: 5,
    completed_count: 0,
    total_minutes: 46,
    total_calories: 330,
    completedExercises: [] as number[],
    caloriesBurned: 0,
    totalDuration: 0,
    exercises: [
        { exercise_id: 1, exercise_name: "Supino Reto", completed: false, sets: 4, reps: "10" },
        { exercise_id: 2, exercise_name: "Supino Inclinado", completed: false, sets: 3, reps: "12" },
        { exercise_id: 3, exercise_name: "Crucifixo com Halteres", completed: false, sets: 3, reps: "12" },
        { exercise_id: 17, exercise_name: "Tríceps Pulley", completed: false, sets: 3, reps: "12" },
        { exercise_id: 18, exercise_name: "Tríceps Francês", completed: false, sets: 3, reps: "10" },
    ],
};

// =============================================
// INTERFACES PARA WGER (API EXTERNA)
// =============================================

interface WgerTranslation {
    language: number;
    name: string;
}

interface WgerImage {
    image: string;
}

interface WgerItem {
    id: number;
    name: string;
    translations?: WgerTranslation[];
    images?: WgerImage[];
    category?: { name: string };
    equipment?: { name: string }[];
    muscles?: { name_en: string }[];
}

// --- Funções Auxiliares (Helpers) ---

const getWgerTranslationName = (item: WgerItem): string => {
    const translations = item.translations || [];
    const pt = translations.find((t) => t.language === 2);
    if (pt && pt.name) return pt.name;
    return item.name || "";
};

const getWgerImage = (item: WgerItem): string => {
    const imgs = item.images || [];
    if (imgs.length > 0 && imgs[0].image) return imgs[0].image;
    return "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800";
};

const wgerToExercise = (item: WgerItem) => {
    const name = getWgerTranslationName(item);
    if (!name) return null;
    return {
        id: `wger-${item.id}`,
        name,
        category: item.category?.name || "Outro",
        equipment: item.equipment?.map(e => e.name).join(", ") || "Peso Corporal",
        muscles: item.muscles?.map(m => m.name_en) || [],
        image: getWgerImage(item),
        source: "wger",
    };
};

// =============================================
// ROTAS DA API
// =============================================

// GET /api/categories
app.get('/api/categories', (_req: Request, res: Response) => {
    res.json(categories);
});

// GET /api/exercises
app.get('/api/exercises', (req: Request, res: Response) => {
    const cat = req.query.category as string | undefined;
    const diff = req.query.difficulty as string | undefined;

    let result = exercises;
    if (cat && cat !== 'all') {
        result = result.filter(ex => ex.category === cat);
    }
    if (diff && diff !== 'all') {
        result = result.filter(ex => ex.difficulty === diff);
    }
    res.json(result);
});

// GET /api/workout/today
app.get('/api/workout/today', (_req: Request, res: Response) => {
    res.json(todayWorkout);
});

// POST /api/workout/complete/:id
app.post('/api/workout/complete/:id', (req: Request, res: Response) => {
    const exId = Number(req.params.id);
    const weight = Number(req.body?.weight) || 0;
    const reps = Number(req.body?.reps) || 0;

    const entry = todayWorkout.exercises.find(e => Number(e.exercise_id) === exId);
    const realEx = exercises.find(e => e.id === exId);

    if (entry && !entry.completed) {
        entry.completed = true;
        todayWorkout.completed_count += 1;
        todayWorkout.completedExercises.push(exId);

        // Atualiza calorias e duração com base no exercício real
        if (realEx) {
            todayWorkout.caloriesBurned += realEx.calories;
            todayWorkout.totalDuration += realEx.duration_min;
        }
    }

    if (realEx) {
        history.push({
            date: new Date().toISOString().slice(0, 10),
            exercise_id: realEx.id,
            exercise_name: realEx.name,
            category: realEx.category,
            weight,
            reps,
            sets: realEx.sets,
        });
        saveHistory(history);
    }

    res.json(todayWorkout);
});

// GET /api/history?category=...
app.get('/api/history', (req: Request, res: Response) => {
    const cat = req.query.category as string | undefined;
    let result = history;
    if (cat && cat !== 'all') {
        result = result.filter(h => h.category === cat);
    }
    res.json(result);
});

// GET /api/exercises/external?search=...
app.get('/api/exercises/external', async (req: Request, res: Response) => {
    const search = req.query.search as string || "";
    const url = "https://wger.de/api/v2/exerciseinfo/";
    const params: any = { language: 2, limit: 20 };

    if (search) params.name = search;

    try {
        const response = await axios.get(url, { params, timeout: 10000 });
        const rawResults: WgerItem[] = response.data.results || [];
        const results = rawResults.map(it => wgerToExercise(it)).filter(ex => ex !== null);

        return res.json({ count: results.length, results });
    } catch (error: any) {
        console.error(`wger error: ${error.message}`);
        return res.status(502).json({ detail: `External API error: ${error.message}` });
    }
});

// =============================================
// INICIAR SERVIDOR
// =============================================

app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n🚀 FitLife Pro API rodando em http://localhost:${PORT}`);
    console.log(`📱 Acesse pelo celular: http://192.168.0.93:${PORT}/api\n`);
});