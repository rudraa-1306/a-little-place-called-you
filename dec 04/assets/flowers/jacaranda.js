export function createJacaranda(THREE) {

    const flower = new THREE.Group();

    const purple = new THREE.MeshStandardMaterial({
        color: "#9874C9",
        roughness: 0.45,
        side: THREE.DoubleSide
    });

    const lightPurple = new THREE.MeshStandardMaterial({
        color: "#C0A3E4",
        roughness: 0.42,
        side: THREE.DoubleSide
    });

    const green = new THREE.MeshStandardMaterial({
        color: "#527B4C",
        roughness: 0.7
    });

    // MAIN BRANCH
    const branchCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, -1.5, 0),
        new THREE.Vector3(0.08, -0.8, 0),
        new THREE.Vector3(-0.08, -0.1, 0),
        new THREE.Vector3(0.15, 0.7, 0)
    ]);

    flower.add(new THREE.Mesh(
        new THREE.TubeGeometry(branchCurve, 24, 0.025, 8, false),
        green
    ));

    // SMALL BRANCHES
    function addBranch(points, radius = 0.012) {
        const curve = new THREE.CatmullRomCurve3(points);

        flower.add(new THREE.Mesh(
            new THREE.TubeGeometry(curve, 16, radius, 7, false),
            green
        ));
    }

    addBranch([
        new THREE.Vector3(0, -0.4, 0),
        new THREE.Vector3(-0.35, 0.05, 0.02),
        new THREE.Vector3(-0.55, 0.65, 0.02)
    ]);

    addBranch([
        new THREE.Vector3(0.02, 0.1, 0),
        new THREE.Vector3(0.38, 0.45, 0),
        new THREE.Vector3(0.52, 0.95, 0)
    ]);

    // TRUMPET-SHAPED JACARANDA BLOSSOM
    function createBlossom(x, y, z, rotation, material) {

        const blossom = new THREE.Group();

        const geometry = new THREE.BufferGeometry();
        const vertices = [];
        const indices = [];

        const rings = 16;
        const sides = 24;

        for (let i = 0; i <= rings; i++) {

            const t = i / rings;

            const radius = 0.035 + 0.105 * t;

            for (let j = 0; j <= sides; j++) {

                const angle = (j / sides) * Math.PI * 2;

                const flare = 1 + 0.12 * Math.cos(angle * 5) * t;

                const px = radius * flare * Math.cos(angle);
                const pz = radius * flare * Math.sin(angle);

                const py = t * 0.34;

                vertices.push(px, py, pz);
            }
        }

        for (let i = 0; i < rings; i++) {
            for (let j = 0; j < sides; j++) {

                const a = i * (sides + 1) + j;
                const b = a + sides + 1;

                indices.push(a, b, a + 1);
                indices.push(b, b + 1, a + 1);
            }
        }

        geometry.setAttribute(
            "position",
            new THREE.Float32BufferAttribute(vertices, 3)
        );

        geometry.setIndex(indices);
        geometry.computeVertexNormals();

        const petals = new THREE.Mesh(geometry, material);
        blossom.add(petals);

        // DARK FLOWER THROAT
        const throat = new THREE.Mesh(
            new THREE.CylinderGeometry(0.025, 0.018, 0.12, 16),
            new THREE.MeshStandardMaterial({
                color: "#67418E",
                roughness: 0.55
            })
        );

        throat.position.y = 0.07;
        blossom.add(throat);

        blossom.position.set(x, y, z);
        blossom.rotation.z = rotation;
        blossom.rotation.x = -0.35;

        flower.add(blossom);
    }

    // BLOSSOM CLUSTERS
    const positions = [
        [-0.55, 0.62, 0.04],
        [-0.38, 0.88, 0.02],
        [-0.18, 1.05, 0.03],
        [0.05, 0.92, 0.04],
        [0.32, 0.83, 0.03],
        [0.52, 1.02, 0.02],
        [0.18, 1.25, 0.04],
        [-0.15, 1.32, 0.03]
    ];

    positions.forEach((p, i) => {
        createBlossom(
            p[0], p[1], p[2],
            (i % 2 === 0 ? -0.35 : 0.35),
            i % 3 === 0 ? lightPurple : purple
        );
    });

    // FINE COMPOUND LEAVES
    function createLeaf(x, y, z, direction) {

        const group = new THREE.Group();

        const stem = new THREE.Mesh(
            new THREE.CylinderGeometry(0.006, 0.009, 0.55, 8),
            green
        );

        group.add(stem);

        for (let i = 0; i < 9; i++) {

            const leaflet = new THREE.Mesh(
                new THREE.SphereGeometry(0.045, 12, 10),
                green
            );

            leaflet.scale.set(0.55, 1.7, 0.35);

            const side = i % 2 === 0 ? -1 : 1;

            leaflet.position.set(
                side * 0.065,
                -0.23 + i * 0.055,
                0
            );

            leaflet.rotation.z = side * 0.45;

            group.add(leaflet);
        }

        group.position.set(x, y, z);
        group.rotation.z = direction;

        flower.add(group);
    }

    createLeaf(-0.35, -0.45, 0.02, -0.8);
    createLeaf(0.38, -0.12, 0.02, 0.8);
    createLeaf(-0.48, 0.35, 0.02, -0.9);

    return flower;
}