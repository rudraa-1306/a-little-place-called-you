export function createPinkLotus(THREE) {
    const lotus = new THREE.Group();

    // MATERIALS
    const outerPink = new THREE.MeshStandardMaterial({
        color: 0xe99bad, roughness: 0.7
    });

    const blushPink = new THREE.MeshStandardMaterial({
        color: 0xf7cbd2, roughness: 0.7
    });

    const deepPink = new THREE.MeshStandardMaterial({
        color: 0xd77b98, roughness: 0.7
    });

    const palePink = new THREE.MeshStandardMaterial({
        color: 0xffe0e3, roughness: 0.7
    });

    const gold = new THREE.MeshStandardMaterial({
        color: 0xc99a43, roughness: 0.65
    });

    const goldLight = new THREE.MeshStandardMaterial({
        color: 0xf0ca78, roughness: 0.6
    });

    const green = new THREE.MeshStandardMaterial({
        color: 0x718365, roughness: 0.9
    });

    const darkGreen = new THREE.MeshStandardMaterial({
        color: 0x52694e, roughness: 0.9
    });

    // STEM
    const stemCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, -1.9, 0),
        new THREE.Vector3(-0.04, -1.2, 0),
        new THREE.Vector3(0.03, -0.55, 0),
        new THREE.Vector3(0, 0.12, 0)
    ]);

    lotus.add(new THREE.Mesh(
        new THREE.TubeGeometry(stemCurve, 32, 0.035, 10, false),
        darkGreen
    ));

    // THICK, CURVED 3D PETALS
    function createPetal({
        angle,
        length,
        width,
        height,
        material,
        radius,
        thickness
    }) {
        const rows = 24;
        const columns = 12;

        const vertices = [];
        const indices = [];

        for (let side = 0; side < 2; side++) {
            for (let i = 0; i <= rows; i++) {
                const t = i / rows;

                for (let j = 0; j <= columns; j++) {
                    const u = (j / columns) * 2 - 1;

                    const shape = Math.pow(
                        Math.sin(Math.PI * t), 0.7
                    );

                    const petalWidth = width * shape;

                    const radial =
                        radius + length * t;

                    const tangent = u * petalWidth;

                    // Natural curved petal surface
                    const vertical =
                        height +
                        0.30 * t +
                        0.16 * u * u * shape -
                        0.08 * t * t;

                    // Slightly raised central vein
                    const surface =
                        0.07 * shape * (1 - u * u);

                    const depth = side === 0
                        ? surface + thickness / 2
                        : surface - thickness / 2;

                    // Rotate around the vertical flower axis
                    const x =
                        radial * Math.cos(angle) -
                        tangent * Math.sin(angle);

                    const z =
                        radial * Math.sin(angle) +
                        tangent * Math.cos(angle);

                    vertices.push(
                        x,
                        vertical + depth,
                        z
                    );
                }
            }
        }

        const layerSize = (rows + 1) * (columns + 1);

        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < columns; j++) {
                const a = i * (columns + 1) + j;
                const b = a + columns + 1;

                // Front
                indices.push(a, a + 1, b);
                indices.push(b, a + 1, b + 1);

                // Back
                const c = a + layerSize;
                const d = b + layerSize;

                indices.push(c, d, c + 1);
                indices.push(d, d + 1, c + 1);
            }
        }

        // Connect the edges to give the petal volume
        for (let j = 0; j < columns; j++) {
            const a = j;
            const b = j + 1;
            const c = layerSize + j;
            const d = layerSize + j + 1;

            indices.push(a, c, b);
            indices.push(b, c, d);
        }

        for (let i = 0; i < rows; i++) {
            const a = i * (columns + 1) + columns;
            const b = (i + 1) * (columns + 1) + columns;
            const c = a + layerSize;
            const d = b + layerSize;

            indices.push(a, b, c);
            indices.push(b, d, c);
        }

        const geometry = new THREE.BufferGeometry();

        geometry.setAttribute(
            "position",
            new THREE.Float32BufferAttribute(vertices, 3)
        );

        geometry.setIndex(indices);
        geometry.computeVertexNormals();

        lotus.add(new THREE.Mesh(geometry, material));
    }

    // FLOWER BASE — green sepals underneath
    const base = new THREE.Mesh(
        new THREE.SphereGeometry(0.25, 24, 16),
        green
    );

    base.scale.set(1, 0.55, 1);
    base.position.y = 0.32;
    lotus.add(base);

    // OUTER PETALS
    for (let i = 0; i < 14; i++) {
        createPetal({
            angle: (i / 14) * Math.PI * 2,
            length: 0.85,
            width: 0.23,
            height: 0.20,
            material: i % 3 === 0 ? blushPink : outerPink,
            radius: 0.10,
            thickness: 0.045
        });
    }

    // MIDDLE PETALS
    for (let i = 0; i < 12; i++) {
        createPetal({
            angle: (i / 12) * Math.PI * 2 + 0.20,
            length: 0.69,
            width: 0.19,
            height: 0.28,
            material: i % 2 === 0 ? deepPink : blushPink,
            radius: 0.07,
            thickness: 0.045
        });
    }

    // INNER PETALS
    for (let i = 0; i < 9; i++) {
        createPetal({
            angle: (i / 9) * Math.PI * 2 + 0.35,
            length: 0.50,
            width: 0.15,
            height: 0.36,
            material: i % 2 === 0 ? palePink : blushPink,
            radius: 0.04,
            thickness: 0.04
        });
    }

    // CENTRAL GOLDEN SEED POD
    const pod = new THREE.Mesh(
        new THREE.SphereGeometry(0.19, 32, 24),
        gold
    );

    pod.scale.set(1, 0.72, 1);
    pod.position.y = 0.48;
    lotus.add(pod);

    // SEED HOLES
    for (let i = 0; i < 17; i++) {
        const angle = i * 2.399;
        const radius = 0.14 * Math.sqrt(i / 17);

        const seed = new THREE.Mesh(
            new THREE.SphereGeometry(0.019, 12, 10),
            darkGreen
        );

        seed.position.set(
            Math.cos(angle) * radius,
            0.59,
            Math.sin(angle) * radius
        );

        lotus.add(seed);
    }

    // GREEN SEPALS ON THE REAR
    for (let i = 0; i < 6; i++) {
        createPetal({
            angle: (i / 6) * Math.PI * 2,
            length: 0.38,
            width: 0.10,
            height: 0.05,
            material: darkGreen,
            radius: 0.08,
            thickness: 0.055
        });
    }

    // BROAD LOTUS LEAVES
    function createLeaf(x, y, z, rotation, scale) {
        const leaf = new THREE.Group();

        const disc = new THREE.Mesh(
            new THREE.CircleGeometry(0.5, 48),
            green
        );

        disc.rotation.x = -0.45;
        disc.scale.set(scale, scale * 0.88, 1);

        leaf.add(disc);

        // Leaf vein
        const vein = new THREE.Mesh(
            new THREE.CylinderGeometry(
                0.006, 0.006, 0.85 * scale, 6
            ),
            darkGreen
        );

        vein.rotation.z = Math.PI / 2;
        vein.position.set(0, 0, 0.015);
        leaf.add(vein);

        leaf.position.set(x, y, z);
        leaf.rotation.y = rotation;

        lotus.add(leaf);
    }

    createLeaf(-0.48, -1.25, 0.12, 0.4, 0.95);
    createLeaf(0.48, -1.35, -0.08, -0.5, 0.90);

    return lotus;
}