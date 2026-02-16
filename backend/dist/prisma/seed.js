"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const cards = [
    { id: 1, name: "EL GALLO", imageUrl: "/cards/gallo.jpg", audioUrl: "/audio/1_gallo.mp3" },
    { id: 2, name: "EL DIABLITO", imageUrl: "/cards/diablito.jpg", audioUrl: "/audio/2_diablito.mp3" },
    { id: 3, name: "LA DAMA", imageUrl: "/cards/dama.jpg", audioUrl: "/audio/3_dama.mp3" },
    { id: 4, name: "EL CATRÍN", imageUrl: "/cards/catrin.jpg", audioUrl: "/audio/4_catrin.mp3" },
    { id: 5, name: "EL PARAGUAS", imageUrl: "/cards/paraguas.jpg", audioUrl: "/audio/5_paraguas.mp3" },
    { id: 6, name: "LA SIRENA", imageUrl: "/cards/sirena.jpg", audioUrl: "/audio/6_sirena.mp3" },
    { id: 7, name: "LA ESCALERA", imageUrl: "/cards/escalera.jpg", audioUrl: "/audio/7_escalera.mp3" },
    { id: 8, name: "LA BOTELLA", imageUrl: "/cards/botella.jpg", audioUrl: "/audio/8_botella.mp3" },
    { id: 9, name: "EL BARRIL", imageUrl: "/cards/barril.jpg", audioUrl: "/audio/9_barril.mp3" },
    { id: 10, name: "EL ARBOL", imageUrl: "/cards/arbol.jpg", audioUrl: "/audio/10_arbol.mp3" },
    { id: 11, name: "EL MELÓN", imageUrl: "/cards/melon.jpg", audioUrl: "/audio/11_melon.mp3" },
    { id: 12, name: "EL VALIENTE", imageUrl: "/cards/valiente.jpg", audioUrl: "/audio/12_valiente.mp3" },
    { id: 13, name: "EL GORRITO", imageUrl: "/cards/gorrito.jpg", audioUrl: "/audio/13_gorrito.mp3" },
    { id: 14, name: "LA MUERTE", imageUrl: "/cards/muerte.jpg", audioUrl: "/audio/14_muerte.mp3" },
    { id: 15, name: "LA PERA", imageUrl: "/cards/pera.jpg", audioUrl: "/audio/15_pera.mp3" },
    { id: 16, name: "LA BANDERA", imageUrl: "/cards/bandera.jpg", audioUrl: "/audio/16_bandera.mp3" },
    { id: 17, name: "EL BANDOLÓN", imageUrl: "/cards/bandolon.jpg", audioUrl: "/audio/17_bandolon.mp3" },
    { id: 18, name: "EL VIOLONCELLO", imageUrl: "/cards/violoncello.jpg", audioUrl: "/audio/18_violoncello.mp3" },
    { id: 19, name: "LA GARZA", imageUrl: "/cards/garza.jpg", audioUrl: "/audio/19_garza.mp3" },
    { id: 20, name: "EL PÁJARO", imageUrl: "/cards/pajaro.jpg", audioUrl: "/audio/20_pajaro.mp3" },
    { id: 21, name: "LA MANO", imageUrl: "/cards/mano.jpg", audioUrl: "/audio/21_mano.mp3" },
    { id: 22, name: "LA BOTA", imageUrl: "/cards/bota.jpg", audioUrl: "/audio/22_bota.mp3" },
    { id: 23, name: "LA LUNA", imageUrl: "/cards/luna.jpg", audioUrl: "/audio/23_luna.mp3" },
    { id: 24, name: "EL COTORRO", imageUrl: "/cards/cotorro.jpg", audioUrl: "/audio/24_cotorro.mp3" },
    { id: 25, name: "EL BORRACHO", imageUrl: "/cards/borracho.jpg", audioUrl: "/audio/25_borracho.mp3" },
    { id: 26, name: "EL NEGRITO", imageUrl: "/cards/negrito.jpg", audioUrl: "/audio/26_negrito.mp3" },
    { id: 27, name: "EL CORAZÓN", imageUrl: "/cards/corazon.jpg", audioUrl: "/audio/27_corazon.mp3" },
    { id: 28, name: "LA SANDÍA", imageUrl: "/cards/sandia.jpg", audioUrl: "/audio/28_sandia.mp3" },
    { id: 29, name: "EL TAMBOR", imageUrl: "/cards/tambor.jpg", audioUrl: "/audio/29_tambor.mp3" },
    { id: 30, name: "EL CAMARÓN", imageUrl: "/cards/camaron.jpg", audioUrl: "/audio/30_camaron.mp3" },
    { id: 31, name: "LAS JARAS", imageUrl: "/cards/jaras.jpg", audioUrl: "/audio/31_jaras.mp3" },
    { id: 32, name: "EL MÚSICO", imageUrl: "/cards/musico.jpg", audioUrl: "/audio/32_musico.mp3" },
    { id: 33, name: "LA ARAÑA", imageUrl: "/cards/araña.jpg", audioUrl: "/audio/33_araña.mp3" },
    { id: 34, name: "EL SOLDADO", imageUrl: "/cards/soldado.jpg", audioUrl: "/audio/34_soldado.mp3" },
    { id: 35, name: "LA ESTRELLA", imageUrl: "/cards/estrella.jpg", audioUrl: "/audio/35_estrella.mp3" },
    { id: 36, name: "EL CAZO", imageUrl: "/cards/cazo.jpg", audioUrl: "/audio/36_cazo.mp3" },
    { id: 37, name: "EL MUNDO", imageUrl: "/cards/mundo.jpg", audioUrl: "/audio/37_mundo.mp3" },
    { id: 38, name: "EL APACHE", imageUrl: "/cards/apache.jpg", audioUrl: "/audio/38_apache.mp3" },
    { id: 39, name: "EL NOPAL", imageUrl: "/cards/nopal.jpg", audioUrl: "/audio/39_nopal.mp3" },
    { id: 40, name: "EL ALACRÁN", imageUrl: "/cards/alacran.jpg", audioUrl: "/audio/40_alacran.mp3" },
    { id: 41, name: "LA ROSA", imageUrl: "/cards/rosa.jpg", audioUrl: "/audio/41_rosa.mp3" },
    { id: 42, name: "LA CALAVERA", imageUrl: "/cards/calavera.jpg", audioUrl: "/audio/42_calavera.mp3" },
    { id: 43, name: "LA CAMPANA", imageUrl: "/cards/campana.jpg", audioUrl: "/audio/43_campana.mp3" },
    { id: 44, name: "EL CANTARITO", imageUrl: "/cards/cantarito.jpg", audioUrl: "/audio/44_cantarito.mp3" },
    { id: 45, name: "EL VENADO", imageUrl: "/cards/venado.jpg", audioUrl: "/audio/45_venado.mp3" },
    { id: 46, name: "EL SOL", imageUrl: "/cards/sol.jpg", audioUrl: "/audio/46_sol.mp3" },
    { id: 47, name: "LA CORONA", imageUrl: "/cards/corona.jpg", audioUrl: "/audio/47_corona.mp3" },
    { id: 48, name: "LA CHALUPA", imageUrl: "/cards/chalupa.jpg", audioUrl: "/audio/48_chalupa.mp3" },
    { id: 49, name: "EL PINO", imageUrl: "/cards/pino.jpg", audioUrl: "/audio/49_pino.mp3" },
    { id: 50, name: "EL PESCADO", imageUrl: "/cards/pescado.jpg", audioUrl: "/audio/50_pescado.mp3" },
    { id: 51, name: "LA PALMA", imageUrl: "/cards/palma.jpg", audioUrl: "/audio/51_palma.mp3" },
    { id: 52, name: "LA MACETA", imageUrl: "/cards/maceta.jpg", audioUrl: "/audio/52_maceta.mp3" },
    { id: 53, name: "EL ARPA", imageUrl: "/cards/arpa.jpg", audioUrl: "/audio/53_arpa.mp3" },
    { id: 54, name: "LA RANA", imageUrl: "/cards/rana.jpg", audioUrl: "/audio/54_rana.mp3" },
];
async function main() {
    console.log(`Start seeding ...`);
    for (const card of cards) {
        const c = await prisma.card.upsert({
            where: { index: card.id },
            update: {},
            create: {
                index: card.id,
                name: card.name,
                imageUrl: card.imageUrl,
                audioUrl: card.audioUrl,
            },
        });
        console.log(`Created card with id: ${c.id}`);
    }
    console.log(`Seeding finished.`);
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map