import * as Edelweiss from "./edelweiss.js";
import * as ForgetMeNot from "./forget-me-not.js";
import * as Snowdrop from "./snowdrop.js";
import * as PinkLotus from "./pink-lotus.js";
import * as Wisteria from "./wisteria.js";
import * as Gardenia from "./gardenia.js";
import * as Tulip from "./lady-tulip.js";
import * as Jacaranda from "./jacaranda.js";
import * as KingProtea from "./king-protea.js";


export function createBouquet(THREE) {

    const bouquet = new THREE.Group();


    // ==========================================
    // MATERIALS
    // ==========================================

    const gold = new THREE.MeshStandardMaterial({
        color: "#B89555",
        metalness: 0.45,
        roughness: 0.4
    });

    const green = new THREE.MeshStandardMaterial({
        color: "#40583B",
        roughness: 0.9,
        side: THREE.DoubleSide
    });

    const paperMaterials = [
        "#B98F91",
        "#D4B9AE",
        "#C6A49D",
        "#E2CEC2",
        "#A97980"
    ].map(color => new THREE.MeshStandardMaterial({
        color,
        roughness: 0.95,
        side: THREE.DoubleSide
    }));


    // ==========================================
    // FLOWER FACTORY
    // ==========================================

    function addFlower(
        module,
        x,
        y,
        z,
        scale,
        rx = 0,
        ry = 0,
        rz = 0,
        slug = ""
    ) {

        const factory = Object.values(module).find(
            item => typeof item === "function"
        );

        if (!factory) {
            console.error("Flower factory missing:", slug);
            return null;
        }

        const flower = factory(THREE);

        flower.position.set(x, y, z);
        flower.scale.setScalar(scale);
        flower.rotation.set(rx, ry, rz);

        flower.traverse(child => {
            child.userData.flowerSlug = slug;
        });

        bouquet.add(flower);

        return flower;
    }


    // ==========================================
    // BACK LAYER — JACARANDA
    // ==========================================

    addFlower(
        Jacaranda,
        -0.65, 1.05, -0.65,
        0.72,
        0, 0, -0.16,
        "jacaranda"
    );

    addFlower(
        Jacaranda,
        0.65, 1.10, -0.70,
        0.68,
        0, 0, 0.15,
        "jacaranda"
    );


    // ==========================================
    // WISTERIA — CASCADING LEFT SIDE
    // ==========================================

    addFlower(
        Wisteria,
        -1.05, 0.30, -0.10,
        0.78,
        0, 0, 0.08,
        "wisteria"
    );


    // ==========================================
    // TULIPS — UPPER FLOWERS
    // ==========================================

    addFlower(
        Tulip,
        -0.72, 0.75, 0.20,
        0.68,
        0, 0, -0.12,
        "pink-tulip"
    );

    addFlower(
        Tulip,
        -0.12, 1.05, -0.10,
        0.72,
        0, 0, 0.05,
        "pink-tulip"
    );

    addFlower(
        Tulip,
        0.80, 0.80, 0.05,
        0.67,
        0, 0, 0.12,
        "pink-tulip"
    );


    // ==========================================
    // KING PROTEA — RIGHT SIDE
    // ==========================================

    addFlower(
        KingProtea,
        1.05, 0.35, -0.20,
        0.70,
        0, 0, 0.10,
        "king-protea"
    );


    // ==========================================
    // LOTUS — CENTRE FRONT
    // ==========================================

    addFlower(
        PinkLotus,
        0.05, 0.20, 0.95,
        0.62,
        Math.PI / 2, 0, 0,
        "pink-lotus"
    );


    // ==========================================
    // GARDENIA — LOWER LEFT
    // ==========================================

    addFlower(
        Gardenia,
        -0.90, -0.35, 0.65,
        0.58,
        0, 0, -0.10,
        "gardenia"
    );

    addFlower(
        Gardenia,
        -0.35, -0.55, 0.45,
        0.43,
        0, 0, 0.10,
        "gardenia"
    );


    // ==========================================
    // EDELWEISS — LOWER RIGHT
    // ==========================================

    addFlower(
        Edelweiss,
        0.90, -0.35, 0.65,
        0.58,
        0, 0, 0.10,
        "edelweiss"
    );


    // ==========================================
    // SNOWDROPS — RIGHT EDGE
    // ==========================================

    addFlower(
        Snowdrop,
        1.15, -0.15, 0.25,
        0.52,
        0, 0, -0.12,
        "snowdrop"
    );


    // ==========================================
    // FORGET-ME-NOTS — BLUE FILLER
    // ==========================================

    addFlower(
        ForgetMeNot,
        -0.55, 0.25, 0.95,
        0.38,
        0, 0, 0,
        "forget-me-not"
    );

    addFlower(
        ForgetMeNot,
        0.55, 0.35, 0.90,
        0.40,
        0, 0, 0,
        "forget-me-not"
    );

    addFlower(
        ForgetMeNot,
        0.25, 0.80, 0.30,
        0.32,
        0, 0, 0,
        "forget-me-not"
    );

    addFlower(
        ForgetMeNot,
        -1.00, 0.10, 0.40,
        0.30,
        0, 0, 0,
        "forget-me-not"
    );


    // ==========================================
    // NATURAL GREENERY
    // ==========================================

    function makeLeaf(x, y, z, length, width, angle) {

        const geometry = new THREE.SphereGeometry(
            0.5, 20, 16
        );

        const leaf = new THREE.Mesh(geometry, green);

        leaf.position.set(x, y, z);
        leaf.scale.set(width, length, 0.055);
        leaf.rotation.z = angle;

        bouquet.add(leaf);
    }

    makeLeaf(-1.05, 0.60, -0.35, 0.55, 0.15, -0.7);
    makeLeaf(-1.25, -0.15, 0.25, 0.48, 0.13, -0.5);

    makeLeaf(1.10, 0.60, -0.35, 0.55, 0.14, 0.6);
    makeLeaf(1.20, -0.30, 0.30, 0.50, 0.13, 0.5);

    makeLeaf(-0.45, 0.90, -0.55, 0.45, 0.12, -0.35);
    makeLeaf(0.45, 0.85, -0.60, 0.48, 0.13, 0.35);


    // ==========================================
    // NATURAL FLORIST WRAPPING
    // ==========================================

    function createWrap(angle, width, material, phase) {

        const rows = 32;
        const columns = 28;

        const vertices = [];
        const indices = [];

        for (let i = 0; i <= rows; i++) {

            const t = i / rows;

            // Wide opening and narrow gathered bottom
            const radius = 0.30 + t * 0.92;

            for (let j = 0; j <= columns; j++) {

                const u = j / columns - 0.5;
                const a = angle + u * width;

                // Natural paper folds
                const wave =
                    Math.sin(u * Math.PI * 4 + phase) * 0.025 +
                    Math.sin(u * Math.PI * 2 + phase) * 0.018;

                const r = radius + wave;

                const x = Math.sin(a) * r;
                const z = Math.cos(a) * r;

                const edgeCurve =
                    Math.sin(u * Math.PI * 2 + phase) * 0.045;

                const y = -2.05 + t * 1.22 + edgeCurve;

                vertices.push(x, y, z);
            }
        }

        for (let i = 0; i < rows; i++) {

            for (let j = 0; j < columns; j++) {

                const a = i * (columns + 1) + j;
                const b = a + columns + 1;

                indices.push(
                    a, b, a + 1,
                    b, b + 1, a + 1
                );
            }
        }

        const geometry = new THREE.BufferGeometry();

        geometry.setAttribute(
            "position",
            new THREE.Float32BufferAttribute(vertices, 3)
        );

        geometry.setIndex(indices);
        geometry.computeVertexNormals();

        const mesh = new THREE.Mesh(geometry, material);

        bouquet.add(mesh);
    }


    // ==========================================
    // OVERLAPPING PAPER LAYERS
    // ==========================================

    createWrap(-1.05, 1.30, paperMaterials[0], 0.2);
    createWrap(-0.35, 1.30, paperMaterials[1], 1.1);
    createWrap(0.45, 1.30, paperMaterials[2], 2.1);
    createWrap(1.15, 1.30, paperMaterials[3], 3.0);
    createWrap(2.00, 1.30, paperMaterials[4], 4.0);


    // ==========================================
    // GOLD RIBBON — FLORIST FINISH
    // ==========================================

    const ribbonMaterial = new THREE.MeshStandardMaterial({
        color: "#C5A15E",
        metalness: 0.65,
        roughness: 0.3,
        side: THREE.DoubleSide
    });


    // Ribbon band

    const ribbon = new THREE.Mesh(
        new THREE.TorusGeometry(0.43, 0.035, 16, 80),
        ribbonMaterial
    );

    ribbon.position.set(0, -1.76, 0);
    ribbon.rotation.x = Math.PI / 2;

    bouquet.add(ribbon);


    // ==========================================
    // SOFT BOW LOOPS
    // ==========================================

    function makeBowLoop(x, rotation) {

        const loop = new THREE.Mesh(
            new THREE.SphereGeometry(1, 24, 20),
            ribbonMaterial
        );

        loop.position.set(x, -1.67, 0.48);
        loop.scale.set(0.22, 0.105, 0.045);
        loop.rotation.z = rotation;

        bouquet.add(loop);
    }

    makeBowLoop(-0.19, -0.45);
    makeBowLoop(0.19, 0.45);


    // ==========================================
    // CENTRE KNOT
    // ==========================================

    const knot = new THREE.Mesh(
        new THREE.SphereGeometry(0.075, 24, 24),
        ribbonMaterial
    );

    knot.position.set(0, -1.67, 0.54);
    knot.scale.set(1, 0.85, 0.65);

    bouquet.add(knot);


    // ==========================================
    // SOFT RIBBON TAILS
    // ==========================================

    function makeRibbonTail(x, rotation) {

        const shape = new THREE.Shape();

        shape.moveTo(-0.045, 0);
        shape.lineTo(0.045, 0);
        shape.lineTo(0.065, -0.38);
        shape.lineTo(0, -0.32);
        shape.lineTo(-0.065, -0.38);
        shape.closePath();

        const geometry = new THREE.ShapeGeometry(shape);

        const tail = new THREE.Mesh(
            geometry,
            ribbonMaterial
        );

        tail.position.set(x, -1.70, 0.49);
        tail.rotation.z = rotation;

        bouquet.add(tail);
    }

    makeRibbonTail(-0.15, 0.18);
    makeRibbonTail(0.15, -0.18);


    // ==========================================
    // RETURN COMPLETE BOUQUET
    // ==========================================

    return bouquet;
}