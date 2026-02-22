import { useState } from "react";

const INITIAL_STUDENTS = [
    {
        id: 1,
        name: "Arthur Melo",
        username: "@arthurmelo",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=880&q=80",
        status: "Actif",
        filiere: "Génie Informatique",
        email: "arthur.melo@campus.edu",
        promo: "2025",
        teams: ["IA", "Web", "Robotique"],
    },
    {
        id: 2,
        name: "Amelia Anderson",
        username: "@ameliaanderson",
        avatar: "https://images.unsplash.com/photo-1531590878845-12627191e687?ixlib=rb-1.2.1&auto=format&fit=crop&w=764&q=80",
        status: "Actif",
        filiere: "Génie Civil",
        email: "amelia.anderson@campus.edu",
        promo: "2024",
        teams: ["BTP", "Énergie"],
    },
    {
        id: 3,
        name: "Junior Reis",
        username: "@junior",
        avatar: "https://images.unsplash.com/photo-1608174386344-80898cec6beb?ixlib=rb-1.2.1&auto=format&fit=crop&w=687&q=80",
        status: "Inactif",
        filiere: "Management",
        email: "junior.reis@campus.edu",
        promo: "2026",
        teams: ["Finance", "RH", "Marketing"],
    },
    {
        id: 4,
        name: "Olivia Wathan",
        username: "@oliviawathan",
        avatar: "https://images.unsplash.com/photo-1488508872907-592763824245?ixlib=rb-1.2.1&auto=format&fit=crop&w=1470&q=80",
        status: "Actif",
        filiere: "Architecture",
        email: "olivia.wathan@campus.edu",
        promo: "2025",
        teams: ["Design", "Urbanisme"],
    },
    {
        id: 5,
        name: "Mia Laurent",
        username: "@mia",
        avatar: "https://images.unsplash.com/photo-1499470932971-a90681ce8530?ixlib=rb-1.2.1&auto=format&fit=crop&w=1470&q=80",
        status: "Actif",
        filiere: "Arts & Médias",
        email: "mia.laurent@campus.edu",
        promo: "2026",
        teams: ["Graphisme", "Photo"],
    },
];

const FILIERES = ["Génie Informatique", "Génie Civil", "Management", "Architecture", "Arts & Médias"];
const ALL_TEAMS = ["IA", "Web", "Robotique", "BTP", "Énergie", "Finance", "RH", "Marketing", "Design", "Urbanisme", "Graphisme", "Photo"];

const teamColors = {
    IA: "bg-violet-100 text-violet-700",
    Web: "bg-sky-100 text-sky-700",
    Robotique: "bg-orange-100 text-orange-700",
    BTP: "bg-amber-100 text-amber-700",
    Énergie: "bg-green-100 text-green-700",
    Finance: "bg-blue-100 text-blue-700",
    RH: "bg-pink-100 text-pink-700",
    Marketing: "bg-rose-100 text-rose-700",
    Design: "bg-indigo-100 text-indigo-700",
    Urbanisme: "bg-teal-100 text-teal-700",
    Graphisme: "bg-fuchsia-100 text-fuchsia-700",
    Photo: "bg-lime-100 text-lime-700",
};

const filiereColors = {
    "Génie Informatique": "bg-sky-50 text-sky-800 border border-sky-200",
    "Génie Civil": "bg-amber-50 text-amber-800 border border-amber-200",
    Management: "bg-emerald-50 text-emerald-800 border border-emerald-200",
    Architecture: "bg-purple-50 text-purple-800 border border-purple-200",
    "Arts & Médias": "bg-pink-50 text-pink-800 border border-pink-200",
};

const EMPTY_FORM = { name: "", username: "", avatar: "", status: "Actif", filiere: FILIERES[0], email: "", promo: "", teams: [] };

// ─── Modal Formulaire (Create / Edit) ───────────────────────────────────────
function StudentModal({ initial, onSave, onClose }) {
    const [form, setForm] = useState(initial || EMPTY_FORM);

    const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

    const toggleTeam = (team) =>
        set("teams", form.teams.includes(team) ? form.teams.filter((t) => t !== team) : [...form.teams, team]);

    const handleSave = () => {
        if (!form.name.trim() || !form.email.trim()) return alert("Nom et email obligatoires.");
        onSave(form);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden">
                {/* Modal header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                    <h2 className="text-base font-semibold text-slate-800">
                        {initial ? "✏️ Modifier l'étudiant" : "➕ Nouvel étudiant"}
                    </h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Modal body */}
                <div className="px-6 py-5 space-y-4 max-h-[70vh] overflow-y-auto">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-slate-600 mb-1">Nom complet *</label>
                            <input
                                value={form.name}
                                onChange={(e) => set("name", e.target.value)}
                                placeholder="Jean Dupont"
                                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-300"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-600 mb-1">Nom d'utilisateur</label>
                            <input
                                value={form.username}
                                onChange={(e) => set("username", e.target.value)}
                                placeholder="@jeandupont"
                                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-300"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-slate-600 mb-1">Email *</label>
                        <input
                            value={form.email}
                            onChange={(e) => set("email", e.target.value)}
                            placeholder="jean.dupont@campus.edu"
                            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-300"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-slate-600 mb-1">URL Avatar</label>
                        <input
                            value={form.avatar}
                            onChange={(e) => set("avatar", e.target.value)}
                            placeholder="https://..."
                            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-300"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-slate-600 mb-1">Filière</label>
                            <select
                                value={form.filiere}
                                onChange={(e) => set("filiere", e.target.value)}
                                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-300 bg-white"
                            >
                                {FILIERES.map((f) => <option key={f}>{f}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-600 mb-1">Promotion</label>
                            <input
                                value={form.promo}
                                onChange={(e) => set("promo", e.target.value)}
                                placeholder="2025"
                                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-300"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-slate-600 mb-1">Statut</label>
                        <div className="flex gap-2">
                            {["Actif", "Inactif"].map((s) => (
                                <button
                                    key={s}
                                    onClick={() => set("status", s)}
                                    className={`px-4 py-1.5 rounded-lg text-xs font-medium border transition-colors ${form.status === s
                                            ? s === "Actif"
                                                ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                                                : "bg-slate-100 text-slate-700 border-slate-300"
                                            : "bg-white text-slate-400 border-slate-200 hover:bg-slate-50"
                                        }`}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-slate-600 mb-2">Groupes</label>
                        <div className="flex flex-wrap gap-1.5">
                            {ALL_TEAMS.map((team) => (
                                <button
                                    key={team}
                                    onClick={() => toggleTeam(team)}
                                    className={`px-2.5 py-1 rounded text-xs font-medium border transition-all ${form.teams.includes(team)
                                            ? (teamColors[team] || "bg-gray-100 text-gray-700") + " border-transparent scale-105"
                                            : "bg-white text-slate-400 border-slate-200 hover:bg-slate-50"
                                        }`}
                                >
                                    {team}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Modal footer */}
                <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-slate-100 bg-slate-50">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                        Annuler
                    </button>
                    <button
                        onClick={handleSave}
                        className="px-4 py-2 text-sm font-medium text-white bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors"
                    >
                        {initial ? "Enregistrer" : "Créer l'étudiant"}
                    </button>
                </div>
            </div>
        </div>
    );
}

// ─── Modal de confirmation de suppression ────────────────────────────────────
function DeleteModal({ student, onConfirm, onClose }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm mx-4 p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-red-50 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                    </svg>
                </div>
                <h3 className="text-base font-semibold text-slate-800 mb-1">Supprimer l'étudiant ?</h3>
                <p className="text-sm text-slate-500 mb-5">
                    <span className="font-medium text-slate-700">{student.name}</span> sera définitivement retiré(e) du campus. Cette action est irréversible.
                </p>
                <div className="flex gap-2">
                    <button
                        onClick={onClose}
                        className="flex-1 px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                        Annuler
                    </button>
                    <button
                        onClick={onConfirm}
                        className="flex-1 px-4 py-2 text-sm font-medium text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors"
                    >
                        Supprimer
                    </button>
                </div>
            </div>
        </div>
    );
}

// ─── Modal de visualisation (Read) ──────────────────────────────────────────
function ViewModal({ student, onClose, onEdit }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
                <div className="relative h-24 bg-gradient-to-r from-slate-700 to-slate-900">
                    <button onClick={onClose} className="absolute top-3 right-3 text-white/70 hover:text-white transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                    <img
                        src={student.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=random`}
                        alt={student.name}
                        className="absolute -bottom-8 left-6 w-16 h-16 rounded-full object-cover ring-4 ring-white shadow-md"
                    />
                </div>
                <div className="px-6 pt-12 pb-6">
                    <div className="flex items-start justify-between">
                        <div>
                            <h3 className="text-lg font-bold text-slate-800">{student.name}</h3>
                            <p className="text-sm text-slate-400">{student.username}</p>
                        </div>
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${student.status === "Actif" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${student.status === "Actif" ? "bg-emerald-500" : "bg-slate-400"}`} />
                            {student.status}
                        </span>
                    </div>

                    <div className="mt-4 space-y-2.5 text-sm">
                        <div className="flex items-center gap-2 text-slate-600">
                            <span className="text-slate-400">📧</span> {student.email}
                        </div>
                        <div className="flex items-center gap-2 text-slate-600">
                            <span className="text-slate-400">🎓</span>
                            <span className={`px-2 py-0.5 rounded text-xs font-medium ${filiereColors[student.filiere] || "bg-gray-100 text-gray-600"}`}>{student.filiere}</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-600">
                            <span className="text-slate-400">📅</span> Promotion {student.promo}
                        </div>
                        <div className="flex items-start gap-2 text-slate-600">
                            <span className="text-slate-400 mt-0.5">👥</span>
                            <div className="flex flex-wrap gap-1">
                                {student.teams.length > 0 ? student.teams.map((t) => (
                                    <span key={t} className={`px-2 py-0.5 rounded text-xs font-medium ${teamColors[t] || "bg-gray-100 text-gray-600"}`}>{t}</span>
                                )) : <span className="text-slate-400 text-xs">Aucun groupe</span>}
                            </div>
                        </div>
                    </div>

                    <div className="mt-5 flex gap-2">
                        <button
                            onClick={onEdit}
                            className="flex-1 px-4 py-2 text-sm font-medium text-white bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors"
                        >
                            ✏️ Modifier
                        </button>
                        <button
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors"
                        >
                            Fermer
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ─── Composant principal ─────────────────────────────────────────────────────
export default function StudentTable() {
    const [students, setStudents] = useState(INITIAL_STUDENTS);
    const [selected, setSelected] = useState([]);
    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("Tous");
    const [page, setPage] = useState(1);

    // Modals
    const [showCreate, setShowCreate] = useState(false);
    const [editStudent, setEditStudent] = useState(null);
    const [viewStudent, setViewStudent] = useState(null);
    const [deleteStudent, setDeleteStudent] = useState(null);
    const [deleteBulk, setDeleteBulk] = useState(false);

    // Toast
    const [toast, setToast] = useState(null);
    const showToast = (msg, type = "success") => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 3000);
    };

    // CRUD handlers
    const handleCreate = (form) => {
        const newStudent = { ...form, id: Date.now() };
        setStudents((prev) => [newStudent, ...prev]);
        setShowCreate(false);
        showToast("Étudiant ajouté avec succès ✓");
    };

    const handleUpdate = (form) => {
        setStudents((prev) => prev.map((s) => (s.id === editStudent.id ? { ...s, ...form } : s)));
        setEditStudent(null);
        setViewStudent(null);
        showToast("Modifications enregistrées ✓");
    };

    const handleDelete = (student) => {
        setStudents((prev) => prev.filter((s) => s.id !== student.id));
        setDeleteStudent(null);
        setSelected((prev) => prev.filter((id) => id !== student.id));
        showToast(`${student.name} supprimé(e)`, "error");
    };

    const handleDeleteBulk = () => {
        setStudents((prev) => prev.filter((s) => !selected.includes(s.id)));
        setSelected([]);
        setDeleteBulk(false);
        showToast(`${selected.length} étudiant(s) supprimé(s)`, "error");
    };

    const toggleSelect = (id) =>
        setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);

    const toggleAll = () =>
        setSelected(selected.length === filtered.length ? [] : filtered.map((s) => s.id));

    const filtered = students.filter((s) => {
        const matchSearch =
            s.name.toLowerCase().includes(search.toLowerCase()) ||
            s.email.toLowerCase().includes(search.toLowerCase()) ||
            s.filiere.toLowerCase().includes(search.toLowerCase());
        const matchStatus = filterStatus === "Tous" || s.status === filterStatus;
        return matchSearch && matchStatus;
    });

    return (
        <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", minHeight: "100vh" }} className="bg-transparent p-6">

            {/* Toast */}
            {toast && (
                <div className={`fixed top-5 right-5 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-medium text-white transition-all ${toast.type === "error" ? "bg-red-500" : "bg-slate-800"}`}>
                    {toast.msg}
                </div>
            )}

            {/* Modals */}
            {showCreate && <StudentModal onSave={handleCreate} onClose={() => setShowCreate(false)} />}
            {editStudent && <StudentModal initial={editStudent} onSave={handleUpdate} onClose={() => setEditStudent(null)} />}
            {viewStudent && !editStudent && (
                <ViewModal
                    student={viewStudent}
                    onClose={() => setViewStudent(null)}
                    onEdit={() => { setEditStudent(viewStudent); setViewStudent(null); }}
                />
            )}
            {deleteStudent && <DeleteModal student={deleteStudent} onConfirm={() => handleDelete(deleteStudent)} onClose={() => setDeleteStudent(null)} />}
            {deleteBulk && (
                <DeleteModal
                    student={{ name: `${selected.length} étudiant(s) sélectionné(s)` }}
                    onConfirm={handleDeleteBulk}
                    onClose={() => setDeleteBulk(false)}
                />
            )}

            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center justify-between flex-wrap gap-3">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800 tracking-tight"> Étudiants du Campus 2iE</h1>
                        <p className="text-sm text-slate-500 mt-0.5">
                            {students.length} étudiant{students.length > 1 ? "s" : ""} enregistré{students.length > 1 ? "s" : ""}
                        </p>
                    </div>
                    <div className="flex gap-2">
                        {selected.length > 0 && (
                            <button
                                onClick={() => setDeleteBulk(true)}
                                className="flex items-center gap-1.5 px-4 py-2 bg-red-50 text-red-600 border border-red-200 text-sm font-medium rounded-lg hover:bg-red-100 transition-colors"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                                </svg>
                                Supprimer ({selected.length})
                            </button>
                        )}
                        <button
                            onClick={() => setShowCreate(true)}
                            className="flex items-center gap-1.5 px-4 py-2 bg-slate-800 text-white text-sm font-medium rounded-lg hover:bg-slate-700 transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                            Ajouter un étudiant
                        </button>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-3 mt-4">
                    <input
                        type="text"
                        placeholder="Rechercher un étudiant..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-slate-300 w-64"
                    />
                    <div className="flex gap-1 bg-white border border-slate-200 rounded-lg p-1">
                        {["Tous", "Actif", "Inactif"].map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilterStatus(f)}
                                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${filterStatus === f ? "bg-slate-800 text-white" : "text-slate-500 hover:bg-slate-100"}`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                    <span className="self-center text-xs text-slate-400">{filtered.length} résultat{filtered.length > 1 ? "s" : ""}</span>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead>
                            <tr className="border-b border-slate-100 bg-slate-50">
                                <th className="py-3 px-4 text-left">
                                    <input type="checkbox" checked={selected.length === filtered.length && filtered.length > 0} onChange={toggleAll} className="rounded border-slate-300" />
                                </th>
                                {["Étudiant", "Statut", "Filière", "Promotion", "Email", "Groupes", "Actions"].map((h) => (
                                    <th key={h} className="py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-left">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={8} className="py-16 text-center">
                                        <div className="text-3xl mb-2">🔍</div>
                                        <p className="text-sm text-slate-400">Aucun étudiant trouvé.</p>
                                        <button onClick={() => setShowCreate(true)} className="mt-3 px-4 py-1.5 text-xs font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                                            + Ajouter un étudiant
                                        </button>
                                    </td>
                                </tr>
                            ) : (
                                filtered.map((student) => (
                                    <tr
                                        key={student.id}
                                        className={`transition-colors hover:bg-slate-50/80 ${selected.includes(student.id) ? "bg-blue-50/40" : ""}`}
                                    >
                                        {/* Checkbox */}
                                        <td className="py-3.5 px-4">
                                            <input type="checkbox" checked={selected.includes(student.id)} onChange={() => toggleSelect(student.id)} className="rounded border-slate-300" />
                                        </td>

                                        {/* Étudiant */}
                                        <td className="py-3.5 px-4">
                                            <div className="flex items-center gap-3">
                                                <img
                                                    src={student.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=random`}
                                                    alt={student.name}
                                                    className="w-9 h-9 rounded-full object-cover ring-2 ring-white shadow-sm"
                                                />
                                                <div>
                                                    <p className="text-sm font-semibold text-slate-800">{student.name}</p>
                                                    <p className="text-xs text-slate-400">{student.username}</p>
                                                </div>
                                            </div>
                                        </td>

                                        {/* Statut */}
                                        <td className="py-3.5 px-4">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${student.status === "Actif" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                                                <span className={`w-1.5 h-1.5 rounded-full ${student.status === "Actif" ? "bg-emerald-500" : "bg-slate-400"}`} />
                                                {student.status}
                                            </span>
                                        </td>

                                        {/* Filière */}
                                        <td className="py-3.5 px-4">
                                            <span className={`px-2.5 py-1 rounded-md text-xs font-medium ${filiereColors[student.filiere] || "bg-gray-100 text-gray-600"}`}>
                                                {student.filiere}
                                            </span>
                                        </td>

                                        {/* Promotion */}
                                        <td className="py-3.5 px-4">
                                            <span className="text-sm font-semibold text-slate-600">Promo {student.promo}</span>
                                        </td>

                                        {/* Email */}
                                        <td className="py-3.5 px-4">
                                            <span className="text-sm text-slate-500">{student.email}</span>
                                        </td>

                                        {/* Groupes */}
                                        <td className="py-3.5 px-4">
                                            <div className="flex flex-wrap gap-1">
                                                {student.teams.map((team) => (
                                                    <span key={team} className={`px-2 py-0.5 rounded text-xs font-medium ${teamColors[team] || "bg-gray-100 text-gray-600"}`}>
                                                        {team}
                                                    </span>
                                                ))}
                                            </div>
                                        </td>

                                        {/* Actions CRUD */}
                                        <td className="py-3.5 px-4">
                                            <div className="flex items-center gap-1">
                                                {/* Read */}
                                                <button
                                                    title="Voir le profil"
                                                    onClick={() => setViewStudent(student)}
                                                    className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-md transition-colors"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    </svg>
                                                </button>
                                                {/* Update */}
                                                <button
                                                    title="Modifier"
                                                    onClick={() => setEditStudent(student)}
                                                    className="p-1.5 text-slate-400 hover:text-amber-500 hover:bg-amber-50 rounded-md transition-colors"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" />
                                                    </svg>
                                                </button>
                                                {/* Delete */}
                                                <button
                                                    title="Supprimer"
                                                    onClick={() => setDeleteStudent(student)}
                                                    className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Footer / Pagination */}
                <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 bg-slate-50">
                    <p className="text-xs text-slate-400">
                        {selected.length > 0 ? `${selected.length} étudiant(s) sélectionné(s)` : `${filtered.length} étudiant(s) au total`}
                    </p>
                    <div className="flex gap-1">
                        <button onClick={() => setPage((p) => Math.max(1, p - 1))} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors">
                            ← Précédent
                        </button>
                        {[1, 2, 3].map((n) => (
                            <button key={n} onClick={() => setPage(n)} className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors ${page === n ? "bg-slate-800 text-white" : "text-slate-500 hover:bg-slate-100"}`}>
                                {n}
                            </button>
                        ))}
                        <span className="px-2 py-1.5 text-xs text-slate-400">...</span>
                        <button onClick={() => setPage((p) => Math.min(14, p + 1))} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors">
                            Suivant →
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

