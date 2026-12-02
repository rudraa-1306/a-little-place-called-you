export function createKingProtea(THREE) {

    const flower = new THREE.Group();

    // MATERIALS
    const stemMat = new THREE.MeshStandardMaterial({
        color: "#527348",
        roughness: 0.8
    });

    const outerPink = new THREE.MeshStandardMaterial({
        color: "#C96F91",
        roughness: 0.48,
        side: THREE.DoubleSide
    });

    const middlePink = new THREE.MeshStandardMaterial({
        color: "#E18BA8",
        roughness: 0.45,
        side: THREE.DoubleSide
    });

    const innerPink = new THREE.MeshStandardMaterial({
        color: "#F2B5C5",
        roughness: 0.42,
        side: THREE.DoubleSide
    });

    const centreMat = new THREE.MeshStandardMaterial({
        color: "#E8B99B",
        roughness: 0.8
    });

    const floretMat = new THREE.MeshStandardMaterial({
        color: "#B87572",
        roughness: 0.75
    });

    // STEM
    const stemCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, -1.8, 0),
        new THREE.Vector3(0.04, -1.1, 0),
        new THREE.Vector3(0, -0.35, 0),
        new THREE.Vector3(0, 0, 0)
    ]);

    flower.add(new THREE.Mesh(
        new THREE.TubeGeometry(stemCurve, 32, 0.045, 12, false),
        stemMat
    ));

    // CURVED PROTEA BRACTS
    function createBract(angle, length, width, material, layer) {

        const rows = 28;
        const cols = 16;

        const vertices = [];
        const indices = [];

        for (let i = 0; i <= rows; i++) {

            const t = i / rows;

            const widthShape = Math.pow(
                Math.sin(Math.PI * t),
                0.65
            );

            const currentWidth =
                width * (0.12 + 0.88 * widthShape);

            const radial =
                0.12 + layer * 0.055 +
                0.40 * t * t;

            const y =
                0.02 + length * t -
                0.12 * t * t;

            for (let j = 0; j <= cols; j++) {

                const u = (j / cols) * 2 - 1;

                const x = u * currentWidth / 2;

                // Natural curved petal surface
                const z =
                    0.12 * Math.sin(Math.PI * t) *
                    (1 - u * u);

                const px =
                    radial * Math.cos(angle) -
                    x * Math.sin(angle);

                const pz =
                    radial * Math.sin(angle) +
                    x * Math.cos(angle) + z;

                vertices.push(px, y, pz);
            }
        }

        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {

                const a = i * (cols + 1) + j;
                const b = a + cols + 1;

                indices.push(a, b, a + 1);
                indices.push(b, b + 1, a + 1);
            }
        }

        const geometry = new THREE.BufferGeometry();

        geometry.setAttribute(
            "position",
            new THREE.Float32BufferAttribute(vertices, 3)
        );

        geometry.setIndex(indices);
        geometry.computeVertexNormals();

        const bract = new THREE.Mesh(geometry, material);

        flower.add(bract);
    }

    // OUTER LAYER — LARGE POINTED PINK BRACTS
    for (let i = 0; i < 15; i++) {

        const angle = (i / 15) * Math.PI * 2;

        createBract(
            angle,
            1.05,
            0.34,
            outerPink,
            0
        );
    }

    // MIDDLE LAYER
    for (let i = 0; i < 13; i++) {

        const angle =
            (i / 13) * Math.PI * 2 + 0.18;

        createBract(
            angle,
            0.91,
            0.29,
            middlePink,
            1
        );
    }

    // INNER LAYER
    for (let i = 0; i < 11; i++) {

        const angle =
            (i / 11) * Math.PI * 2 + 0.32;

        createBract(
            angle,
            0.76,
            0.23,
            innerPink,
            2
        );
    }

    // ELONGATED CENTRAL DOME
    const domeVertices = [];
    const domeIndices = [];

    const domeRows = 30;
    const domeSides = 48;

    for (let i = 0; i <= domeRows; i++) {

        const t = i / domeRows;

        const radius =
            0.27 * Math.pow(1 - t, 0.55) + 0.025;

        const y = 0.20 + t * 0.88;

        for (let j = 0; j <= domeSides; j++) {

            const angle =
                (j / domeSides) * Math.PI * 2;

            domeVertices.push(
                radius * Math.cos(angle),
                y,
                radius * Math.sin(angle)
            );
        }
    }

    for (let i = 0; i < domeRows; i++) {
        for (let j = 0; j < domeSides; j++) {

            const a = i * (domeSides + 1) + j;
            const b = a + domeSides + 1;

            domeIndices.push(a, a + 1, b);
            domeIndices.push(b, a + 1, b + 1);
        }
    }

    const domeGeometry = new THREE.BufferGeometry();

    domeGeometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(domeVertices, 3)
    );

    domeGeometry.setIndex(domeIndices);
    domeGeometry.computeVertexNormals();

    flower.add(new THREE.Mesh(domeGeometry, centreMat));

    // TINY DENSE FLORETS ON THE DOME
    for (let i = 0; i < 180; i++) {

        const t = (i % 18) / 18;
        const angle = i * 2.399;

        const radius =
            0.24 * Math.sqrt(t);

        const floret = new THREE.Mesh(
            new THREE.ConeGeometry(0.018, 0.11, 6),
            floretMat
        );

        floret.position.set(
            radius * Math.cos(angle),
            0.35 + (1 - t) * 0.70,
            radius * Math.sin(angle)
        );

        flower.add(floret);
    }

    // GREEN LEAVES
    function createLeaf(side, y, length, tilt) {

        const leaf = new THREE.Mesh(
            new THREE.SphereGeometry(1, 28, 20),
            stemMat
        );

        leaf.scale.set(0.13, length, 0.045);
        leaf.position.set(side * 0.17, y, 0);
        leaf.rotation.z = tilt;

        flower.add(leaf);
    }

    createLeaf(-1, -0.75, 0.62, -0.38);
    createLeaf(1, -0.48, 0.68, 0.42);
    createLeaf(-1, -1.12, 0.48, -0.55);

    return flower;
}