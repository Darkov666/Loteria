
import React, { useEffect, useState, useRef } from 'react';

import { LOTERIA_CARDS } from '../data/cards';
import { getGames, getCardStats, clearStats } from '../utils/storage';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import html2canvas from 'html2canvas';

interface StatsData {
    totalGames: number;
    avgDuration: number;
    avgCardsDrawn: number;
    topCards: {
        id: number;
        name: string;
        imageUrl: string;
        count: number;
        frequency: number;
    }[];
    allCards: {
        id: number;
        name: string;
        imageUrl: string;
        count: number;
        frequency: number;
    }[];
}

declare global {
    interface Window {
        Capacitor: any;
    }
}

interface StatsDashboardProps {
    isOpen: boolean;
    onClose: () => void;
}

export const StatsDashboard: React.FC<StatsDashboardProps> = ({ isOpen, onClose }) => {
    const [stats, setStats] = useState<StatsData | null>(null);
    const [loading, setLoading] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen) {
            fetchStats();
        }
    }, [isOpen]);

    const fetchStats = async () => {
        setLoading(true);
        try {
            // Local Calculation
            const games = getGames();
            const cardStats = getCardStats();

            const totalGames = games.length;

            let totalDuration = 0;
            let totalCardsDrawn = 0;

            games.forEach(g => {
                totalDuration += g.durationSec;
                totalCardsDrawn += g.cardsDrawn;
            });

            const avgDuration = totalGames > 0 ? totalDuration / totalGames : 0;
            const avgCardsDrawn = totalGames > 0 ? totalCardsDrawn / totalGames : 0;

            // Generate All Cards Stats
            const allCards = LOTERIA_CARDS.map(card => {
                const count = cardStats[card.id] || 0;
                return {
                    id: card.id,
                    name: card.name,
                    imageUrl: card.imageUrl,
                    count,
                    frequency: totalGames > 0 ? count / totalGames : 0
                };
            }).sort((a, b) => b.count - a.count);

            // Top 10 for Chart
            const topCards = allCards.slice(0, 10);

            setStats({
                totalGames,
                avgDuration,
                avgCardsDrawn,
                topCards,
                allCards
            });

        } catch (error) {
            console.error("Failed to fetch stats", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteStats = () => {
        if (window.confirm("¿Seguro que deseas eliminar todas las estadísticas? Esta acción no se puede deshacer.")) {
            clearStats();
            fetchStats(); // Refresh
        }
    };

    const handleExportStats = async () => {
        if (containerRef.current) {
            try {
                // Wait a bit to ensure rendering is stable if opened recently
                await new Promise(resolve => setTimeout(resolve, 500));

                const canvas = await html2canvas(containerRef.current, {
                    backgroundColor: '#ffffff',
                    scale: 2, // High res
                    useCORS: true, // Handle external images if any
                    logging: false
                });

                const base64Data = canvas.toDataURL('image/png');

                if (window.Capacitor?.isNativePlatform()) {
                    const { Filesystem, Directory } = await import('@capacitor/filesystem');
                    const { Share } = await import('@capacitor/share');

                    const fileName = `loteria-stats-${Date.now()}.png`;

                    // Write the file to the cache directory
                    const result = await Filesystem.writeFile({
                        path: fileName,
                        data: base64Data,
                        directory: Directory.Cache
                    });

                    // Share the file
                    await Share.share({
                        title: 'Estadísticas Lotería',
                        text: 'Mira mis estadísticas de Lotería',
                        url: result.uri,
                        dialogTitle: 'Compartir Estadísticas'
                    });

                } else {
                    // Web Fallback
                    const link = document.createElement('a');
                    link.download = `loteria-stats-${Date.now()}.png`;
                    link.href = base64Data;
                    link.click();
                }

            } catch (err) {
                console.error("Export failed", err);
                alert("Error al exportar estadísticas: " + (err instanceof Error ? err.message : String(err)));
            }
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
                            <h2 className="text-2xl font-black text-gray-800 uppercase tracking-tight">Estadísticas de Juego</h2>
                            <div className="flex items-center gap-2">
                                <button onClick={handleExportStats} className="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-bold hover:bg-blue-200 transition-colors uppercase flex gap-1 items-center">
                                    <span>📸</span> Exportar
                                </button>
                                <button onClick={handleDeleteStats} className="px-3 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-bold hover:bg-red-200 transition-colors uppercase flex gap-1 items-center">
                                    <span>🗑️</span> Borrar
                                </button>
                                <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 text-xl font-bold ml-2">✕</button>
                            </div>
                        </div>

                        <div ref={containerRef} className="p-6 space-y-8 bg-white">
                            {loading ? (
                                <div className="text-center py-20 text-gray-400">Cargando datos...</div>
                            ) : stats ? (
                                <>
                                    {/* Create Summary Cards */}
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-center">
                                            <div className="text-3xl font-black text-blue-600">{stats.totalGames}</div>
                                            <div className="text-xs uppercase font-bold text-blue-400 tracking-wider">Juegos Jugados</div>
                                        </div>
                                        <div className="bg-green-50 p-4 rounded-xl border border-green-100 text-center">
                                            <div className="text-3xl font-black text-green-600">{Math.round(stats.avgDuration)}s</div>
                                            <div className="text-xs uppercase font-bold text-green-400 tracking-wider">Duración Promedio</div>
                                        </div>
                                        <div className="bg-purple-50 p-4 rounded-xl border border-purple-100 text-center">
                                            <div className="text-3xl font-black text-purple-600">{Math.round(stats.avgCardsDrawn)}</div>
                                            <div className="text-xs uppercase font-bold text-purple-400 tracking-wider">Promedio de Cartas</div>
                                        </div>
                                    </div>

                                    {/* Chart section */}
                                    <div className="space-y-4">
                                        <h3 className="text-lg font-bold text-gray-700 flex items-center gap-2">
                                            Cartas más Frecuentes
                                            <span className="text-xs font-normal text-gray-400 bg-gray-100 px-2 py-1 rounded-md">Top 10</span>
                                        </h3>
                                        <div className="h-64 w-full bg-gray-50 rounded-xl p-4 border border-gray-100">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <BarChart data={stats.topCards} margin={{ top: 20, right: 10, left: 0, bottom: 50 }}>
                                                    <XAxis dataKey="name" tick={{ fontSize: 10 }} interval={0} height={60} angle={-45} textAnchor="end" />
                                                    <YAxis allowDecimals={false} />
                                                    <Tooltip
                                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                                        cursor={{ fill: '#f3f4f6' }}
                                                    />
                                                    <Bar dataKey="count" fill="#16a34a" radius={[4, 4, 0, 0]}>
                                                        <LabelList
                                                            dataKey="count"
                                                            position="top"
                                                            fill="#000000"
                                                            fontSize={14}
                                                            fontWeight="bold"
                                                            formatter={(value: any) => `${value}`}
                                                        />
                                                        {stats.topCards.map((_, index) => (
                                                            <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#16a34a' : '#22c55e'} />
                                                        ))}
                                                    </Bar>
                                                </BarChart>
                                            </ResponsiveContainer>
                                        </div>

                                        {/* Detailed List View */}
                                        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                                            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                                                <h3 className="text-lg font-bold text-gray-700">Historial Completo (54 Cartas)</h3>
                                            </div>
                                            <table className="min-w-full divide-y divide-gray-200">
                                                <thead className="bg-gray-50">
                                                    <tr>
                                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Carta</th>
                                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Veces que salió</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="bg-white divide-y divide-gray-200">
                                                    {stats.allCards.map((card) => (
                                                        <tr key={card.id}>
                                                            <td className="px-6 py-4 whitespace-nowrap flex items-center gap-3">
                                                                <img src={card.imageUrl} alt={card.name} className="h-8 w-6 object-cover rounded shadow-sm" />
                                                                <span className="text-sm font-medium text-gray-900">{card.name}</span>
                                                            </td>
                                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-500 font-bold">
                                                                {card.count}
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <div className="text-center py-10 text-gray-500">No hay datos disponibles</div>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
