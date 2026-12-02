export function createLadyTulip(THREE) {

    const flower = new THREE.Group();

    // PETAL MATERIAL
    const petalMaterial = new THREE.MeshStandardMaterial({
        color: "#F49AB5",
        roughness: 0.42,
        side: THREE.DoubleSide
    });

    const stemMaterial = new THREE.MeshStandardMaterial({
        color: "#527C45",
        roughness: 0.75
    });

    const leafMaterial = new THREE.MeshStandardMaterial({
        color: "#648B50",
        roughness: 0.65,
        side: THREE.DoubleSide
    });

    // STEM
    const stemCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, -1.8, 0),
        new THREE.Vector3(0.02, -1.1, 0),
        new THREE.Vector3(0, -0.4, 0),
        new THREE.Vector3(0, 0, 0)
    ]);

    flower.add(new THREE.Mesh(
        new THREE.TubeGeometry(stemCurve, 32, 0.035, 12, false),
        stemMaterial
    ));

    // CURVED VOLUMETRIC PETAL
    function createPetal(angle, height, width, spread) {

        const rows = 28;
        const cols = 24;

        const vertices = [];
        const indices = [];

        for (let i = 0; i <= rows; i++) {

            const t = i / rows;

            const shape = Math.pow(
                Math.sin(Math.PI * t),
                0.72
            );

            const petalWidth =
                width * (0.15 + 0.85 * shape);

            for (let j = 0; j <= cols; j++) {

                const u = (j / cols) * 2 - 1;

                const x = u * petalWidth / 2;

                const y = height * t;

                const z =
                    0.20 * Math.sin(Math.PI * t) *
                    (1 - u * u) +
                    0.08 * t;

                const outward = spread * t * t;

                const localX = x;
                const localZ = z + outward;

                const rotatedX =
                    localX * Math.cos(angle) +
                    localZ * Math.sin(angle);

                const rotatedZ =
                    -localX * Math.sin(angle) +
                    localZ * Math.cos(angle);

                vertices.push(rotatedX, y, rotatedZ);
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

        const material = petalMaterial.clone();

        const petal = new THREE.Mesh(geometry, material);

        return petal;
    }

    // SIX PINK PETALS
    // Three inner petals
    flower.add(createPetal(0, 1.30, 0.72, 0.19));
    flower.add(createPetal(2.094, 1.27, 0.70, 0.22));
    flower.add(createPetal(-2.094, 1.27, 0.70, 0.22));

    // Three outer petals
    flower.add(createPetal(1.047, 1.38, 0.66, 0.34));
    flower.add(createPetal(-1.047, 1.38, 0.66, 0.34));
    flower.add(createPetal(Math.PI, 1.34, 0.66, 0.28));

    // CENTRE
    const centre = new THREE.Mesh(
        new THREE.SphereGeometry(0.075, 20, 16),
        new THREE.MeshStandardMaterial({
            color: "#C64F78",
            roughness: 0.5
        })
    );

    centre.position.y = 0.12;
    flower.add(centre);

    // CALYX
    const calyx = new THREE.Mesh(
        new THREE.SphereGeometry(0.17, 24, 16),
        stemMaterial
    );

    calyx.position.y = -0.03;
    calyx.scale.set(1, 0.55, 1);

    flower.add(calyx);

    // NATURAL TULIP LEAVES
    function createLeaf(side, y, length, tilt) {

        const leaf = new THREE.Mesh(
            new THREE.SphereGeometry(1, 32, 24),
            leafMaterial
        );

        leaf.position.set(side * 0.18, y, 0);
        leaf.scale.set(0.13, length, 0.045);
        leaf.rotation.z = tilt;

        flower.add(leaf);
    }

    createLeaf(-1, -0.78, 0.68, -0.30);
    createLeaf(1, -0.48, 0.62, 0.38);

    return flower;
}