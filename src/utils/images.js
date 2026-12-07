import { getImage } from 'astro:assets';

// Originály sú v src/assets/img, stránky ich adresujú cestou "/img/..."
const files = import.meta.glob('/src/assets/img/**/*.{png,jpg}', {eager: true, import: 'default'});

export function findImage(path) {
    const image = files['/src/assets' + path];
    if (!image) throw new Error(`Obrázok ${path} neexistuje v src/assets`);
    return image;
}

// výkresy a logá majú tenké čiary a drobný text, preto menšia kompresia
export const imageQuality = (path) => /podorys|-rez|axo|situacia|areal|funkcie|logo/.test(path) ? 92 : 85;

// veľká verzia pre galériu
export async function fullImage(path) {
    const image = findImage(path);
    const {src} = await getImage({
        src: image,
        width: Math.min(image.width, 1920),
        format: 'webp',
        quality: imageQuality(path)
    });
    return src;
}
