const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');
const assetsDir = path.join(srcDir, 'assets');
const dataFile = path.join(srcDir, 'data', 'products.ts');

const ignoreDirs = ['products'];

let imports = 'import goldOnyxBar from "@/assets/products/gold-onyx-bar.png";\n' +
    'import colorfulStack from "@/assets/products/colorful-stack.png";\n' +
    'import evilEyeRed from "@/assets/products/evil-eye-red.png";\n' +
    'import crossBracelet from "@/assets/products/cross-bracelet.png";\n' +
    'import evilEyeClose from "@/assets/products/evil-eye-close.png";\n' +
    'import goldTwisted from "@/assets/products/gold-twisted.png";\n' +
    'import blueEvilEyeSet from "@/assets/products/blue-evil-eye-set.png";\n' +
    'import blueEvilEyeSingle from "@/assets/products/blue-evil-eye-single.png";\n';

let productsArray = 'export const products: Product[] = [\n' +
    '  {\n' +
    '    id: "gold-onyx-bar",\n' +
    '    name: "Gold & Onyx Bar Bracelet",\n' +
    '    description: "Elegant 18K gold twisted bar with faceted black onyx beads. A statement piece that embodies sophistication and timeless style.",\n' +
    '    price: 200,\n' +
    '    image: goldOnyxBar,\n' +
    '    category: "Bracelets",\n' +
    '    material: "18K Gold, Black Onyx",\n' +
    '    details: [\n' +
    '      "Handcrafted 18K gold twisted bar",\n' +
    '      "Natural faceted black onyx stones",\n' +
    '      "Adjustable elastic band",\n' +
    '      "Gift box included"\n' +
    '    ]\n' +
    '  },\n' +
    '  {\n' +
    '    id: "colorful-stack",\n' +
    '    name: "Bohemian Stack Collection",\n' +
    '    description: "A vibrant set of artisan bracelets featuring rose quartz, amethyst, and golden beads on handwoven macramé cords.",\n' +
    '    price: 200,\n' +
    '    image: colorfulStack,\n' +
    '    category: "Sets",\n' +
    '    material: "18K Gold, Rose Quartz, Amethyst",\n' +
    '    details: [\n' +
    '      "Set of 4 complementary bracelets",\n' +
    '      "Natural gemstones: rose quartz & amethyst",\n' +
    '      "18K gold accent beads",\n' +
    '      "Adjustable macramé closure"\n' +
    '    ]\n' +
    '  },\n' +
    '  {\n' +
    '    id: "evil-eye-red",\n' +
    '    name: "Evil Eye Protection Bracelet",\n' +
    '    description: "Traditional evil eye charm on a red macramé cord, featuring golden beads for spiritual protection and style.",\n' +
    '    price: 200,\n' +
    '    image: evilEyeRed,\n' +
    '    category: "Protection",\n' +
    '    material: "18K Gold, Glass, Silk Cord",\n' +
    '    details: [\n' +
    '      "Hand-blown glass evil eye charm",\n' +
    '      "18K gold accent beads",\n' +
    '      "Red silk macramé cord",\n' +
    '      "Adjustable sliding knot closure"\n' +
    '    ]\n' +
    '  },\n' +
    '  {\n' +
    '    id: "cross-bracelet",\n' +
    '    name: "Faith Cross Bracelet",\n' +
    '    description: "Elegant 18K gold cross on a deep red macramé cord. A beautiful symbol of faith and devotion.",\n' +
    '    price: 200,\n' +
    '    image: crossBracelet,\n' +
    '    category: "Faith",\n' +
    '    material: "18K Gold, Silk Cord",\n' +
    '    details: [\n' +
    '      "Solid 18K gold cross pendant",\n' +
    '      "Deep red silk macramé cord",\n' +
    '      "18K gold end beads",\n' +
    '      "Adjustable sliding knot"\n' +
    '    ]\n' +
    '  },\n' +
    '  {\n' +
    '    id: "evil-eye-close",\n' +
    '    name: "Nazar Evil Eye Charm",\n' +
    '    description: "Large traditional Nazar evil eye on a vibrant red cord with jasper stones and golden accents.",\n' +
    '    price: 200,\n' +
    '    image: evilEyeClose,\n' +
    '    category: "Protection",\n' +
    '    material: "18K Gold, Glass, Jasper",\n' +
    '    details: [\n' +
    '      "Large hand-blown Nazar charm",\n' +
    '      "Natural red jasper stones",\n' +
    '      "18K gold filigree beads",\n' +
    '      "Adjustable macramé closure"\n' +
    '    ]\n' +
    '  },\n' +
    '  {\n' +
    '    id: "gold-twisted",\n' +
    '    name: "Twisted Gold & Onyx",\n' +
    '    description: "Classic twisted 18K gold bar bracelet with faceted black onyx beads on an elegant sequin backdrop.",\n' +
    '    price: 200,\n' +
    '    image: goldTwisted,\n' +
    '    category: "Bracelets",\n' +
    '    material: "18K Gold, Black Onyx",\n' +
    '    details: [\n' +
    '      "Handcrafted twisted gold bar",\n' +
    '      "Premium black onyx faceted beads",\n' +
    '      "Stretch elastic band",\n' +
    '      "Luxury gift packaging"\n' +
    '    ]\n' +
    '  },\n' +
    '  {\n' +
    '    id: "blue-evil-eye-set",\n' +
    '    name: "Midnight Protection Set",\n' +
    '    description: "Dual bracelet set featuring evil eye charm with lava stone beads on royal blue macramé cord.",\n' +
    '    price: 200,\n' +
    '    image: blueEvilEyeSet,\n' +
    '    category: "Sets",\n' +
    '    material: "18K Gold, Lava Stone, Glass",\n' +
    '    details: [\n' +
    '      "Set of 2 complementary bracelets",\n' +
    '      "Evil eye charm with blue macramé",\n' +
    '      "Natural lava stone beads",\n' +
    '      "18K gold accents throughout"\n' +
    '    ]\n' +
    '  },\n' +
    '  {\n' +
    '    id: "blue-evil-eye-single",\n' +
    '    name: "Blue Nazar Charm",\n' +
    '    description: "Delicate evil eye charm on royal blue macramé cord with golden knot details. Protection meets elegance.",\n' +
    '    price: 200,\n' +
    '    image: blueEvilEyeSingle,\n' +
    '    category: "Protection",\n' +
    '    material: "18K Gold, Glass, Silk Cord",\n' +
    '    details: [\n' +
    '      "Hand-blown evil eye charm",\n' +
    '      "Royal blue silk macramé",\n' +
    '      "18K gold wrapped knots",\n' +
    '      "Adjustable sliding closure"\n' +
    '    ]\n' +
    '  }';

const header = 'export interface Product {\n' +
    '  id: string;\n' +
    '  name: string;\n' +
    '  description: string;\n' +
    '  price: number;\n' +
    '  image: string;\n' +
    '  gallery?: string[];\n' +
    '  category: string;\n' +
    '  material: string;\n' +
    '  details: string[];\n' +
    '}\n\n';

const footer = '\n];\n\n' +
    'export const getProductById = (id: string): Product | undefined => {\n' +
    '  return products.find(product => product.id === id);\n' +
    '};\n';

// Find all directories inside assetsDir
const items = fs.readdirSync(assetsDir);
let productIndex = 1;

for (const item of items) {
    if (ignoreDirs.includes(item)) continue;

    const itemPath = path.join(assetsDir, item);
    const stat = fs.statSync(itemPath);

    if (stat.isDirectory()) {
        const directoryName = item;
        let pName = directoryName;

        // Collect valid images inside this directory
        const folderFiles = fs.readdirSync(itemPath);

        let galleryImports = [];

        for (let i = 0; i < folderFiles.length; i++) {
            const originalFilename = folderFiles[i];
            const fileExt = path.extname(originalFilename).toLowerCase();

            if (!['.jpg', '.jpeg', '.png', '.webp'].includes(fileExt)) {
                continue;
            }

            const originalBasename = path.basename(originalFilename, path.extname(originalFilename));
            const safeBasename = originalBasename.replace(/[^a-zA-Z0-9_-]/g, '_') + fileExt;
            const originalFile = path.join(itemPath, originalFilename);
            const newFile = path.join(itemPath, safeBasename);

            if (newFile !== originalFile) {
                fs.renameSync(originalFile, newFile);
            }

            const relPath = directoryName + "/" + safeBasename;
            const importName = "img_" + productIndex + "_" + i;
            imports += `import ${importName} from "@/assets/${relPath}";\n`;
            galleryImports.push(importName);
        }

        if (galleryImports.length > 0) {
            const safeId = "product-" + Date.now() + "-" + productIndex;
            const mainImage = galleryImports[0];
            const galleryArray = `[${galleryImports.join(', ')}]`;

            productsArray += ',\n' +
                '  {\n' +
                '    id: "' + safeId + '",\n' +
                '    name: "' + pName + '",\n' +
                '    description: "Hermoso producto de nuestra colección: ' + pName + '.",\n' +
                '    price: 150,\n' +
                '    image: ' + mainImage + ',\n' +
                '    gallery: ' + galleryArray + ',\n' +
                '    category: "' + pName + '",\n' +
                '    material: "Premium Materials",\n' +
                '    details: [\n' +
                '      "Handcrafted design",\n' +
                '      "Unique style",\n' +
                '      "Elegant finish"\n' +
                '    ]\n  }';

            productIndex++;
        }
    }
}

const finalFileContent = imports + '\n' + header + productsArray + footer;
fs.writeFileSync(dataFile, finalFileContent);
console.log("Successfully generated products.ts with " + (productIndex - 1) + " new products.");
