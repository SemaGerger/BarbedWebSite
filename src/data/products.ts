export interface Product {
  id: string;
  title: string;
  description: string;
  images: string[];
  categories: string[];
  link: string;
  bestSeller: boolean;
  tags: string[];
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function formatTag(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function createProduct(data: {
  title: string;
  description: string;
  images: string[];
  categories: string[];
  link: string;
  bestSeller: boolean;
}): Product {
  const categories = data.categories ?? [];
  return {
    id: slugify(data.title),
    ...data,
    tags: categories.map(formatTag),
  };
}

export const PRODUCTS: Product[] = [
  // Necklace - Rusty Double Coffin Nail Necklace
  createProduct({
    title: "Rusty Double Coffin Nail Necklace",
    description:
      "Explore our unique handcrafted pendant necklace, made from genuine full vegetable-tanned leather. The side ornaments and cord are meticulously crafted, featuring barbed wires, nails, and a nut made of steel with an authentic rusty patina.\n\n" +
      "The pendant measures 5.5cm x 4.8cm, offering a striking presence. The leather cord, which I also made, has a diameter of 6oz and a full length of 35.43 inches, and is adjustable for a perfect fit.\n\n" +
      "All rusty metal parts have been properly cleaned and treated to ensure they are safe and comfortable to wear. The nails are securely fastened by the barbed wires, adding to the necklace's rugged charm. Due to the handmade nature of this piece, the rusty patina may vary slightly from the photos, making each necklace truly one-of-a-kind.",
    images: [
      "https://r.resimlink.com/eE0D-jQy5.jpg",
      "https://r.resimlink.com/uLNt19SGDr.jpg",
      "https://r.resimlink.com/-Pv8mfxY0.jpg",
      "https://r.resimlink.com/McmqU6.jpg",
      "https://r.resimlink.com/nvts4JSFqI_G.jpg",
    ],
    categories: ["necklace", "leather", "steel", "rusty", "gothic"],
    link: "https://www.etsy.com/listing/1050496525/rusty-double-coffin-nail-necklace?click_key=0457c4b268ce68f11a634208c234f123be1dd224%3A1050496525&click_sum=93efe234&ref=shop_home_feat_2&frs=1",
    bestSeller: true,
  }),

  // Wallet - Native American Indian Skull Carved On Leather Wallet
  createProduct({
    title: "Native American Indian Skull Carved On Leather Wallet",
    description:
      "Discover the intricate beauty of our carved Indian skull and dreamcatcher bifold wallet, crafted from fine vegetable-tanned leather. This wallet is a true masterpiece, adorned with exquisite details that capture the essence of traditional craftsmanship.",
    images: [
      "https://r.resimlink.com/jWsx3om.jpg",
      "https://r.resimlink.com/YBfbtFWjvG.jpg",
      "https://r.resimlink.com/ZjbMwLhInRaB.jpg",
      "https://r.resimlink.com/G9UXp7z.jpg",
    ],
    categories: ["wallet"],
    link: "https://www.etsy.com/listing/1724489683/native-american-indian-skull-carved-on?click_key=e52ae769621957f05bf54e26235f5c52d8fd12eb%3A1724489683&amp;click_sum=dc951b86&amp;ref=shop_home_recs_54&amp;frs=1&amp;crt=1",
    bestSeller: true,
  }),

  // Bracelet - Blackie Frontman Rockstar Single Strap Cuff Bracelet With Rivets
  createProduct({
    title: "Blackie Frontman Rockstar Single Strap Cuff Bracelet With Rivets",
    description:
      "Featuring a sleek 1.4cm single strap adorned with heavy, high-quality stainless steel buckles and rivets, this cuff offers a bold statement with every wear. The back is luxuriously lined with burgundy suede leather and meticulously saddle-stitched in a French style, ensuring superior comfort and lasting quality.\n\n" +
      "The bottom piece boasts intricate multiple scribed detailing and embossed stoned straps, adding a touch of sophistication to its design. With slicked and smooth edges, this cuff not only looks sleek but also feels exceptionally comfortable against the skin.\n\n" +
      "Sturdy, comfortable, and crafted to perfection, this high-quality leather cuff is a truly special piece that you'll cherish for years to come.",
    images: [
      "https://r.resimlink.com/wzcfDS37l_GZ.jpeg",
      "https://r.resimlink.com/zlqBY.jpeg",
      "https://r.resimlink.com/U8xX_u.jpeg",
      "https://r.resimlink.com/bClvSg.jpeg",
      "https://r.resimlink.com/FITXD.jpeg",
    ],
    categories: ["bracelet", "leather", "rockstar"],
    link: "https://www.etsy.com/listing/1569049332/blackie-frontman-rockstar-single-strap?click_key=e2bfb3b5d8f09d9f35db86a1e40904f8640d7be4%3A1569049332&click_sum=dcddcb15&ref=shop_home_recs_19&frs=1",
    bestSeller: false,
  }),

  // Bracelet - Blackie Frontman Rockstar Double Straps Cuff Bracelet With Rivets
  createProduct({
    title: "Blackie Frontman Rockstar Double Straps Cuff Bracelet With Rivets",
    description:
      "Introducing our sexy and charming leather cuff, designed to make you stand out like a frontman of a rock band. This remarkable piece uses 7.5oz high-quality full vegetable-tanned leather, ensuring durability and style.\n\n" +
      "The cuff features 1.4cm double straps with heavy, high-quality stainless steel buckles and rivets, providing a secure and adjustable fit. The back is lined with luxurious burgundy suede leather and saddle stitched in an elegant French style, ensuring both comfort and durability.\n\n" +
      "The center is intricately scribed, while the sides are checkered, and the straps are stone-embossed for a unique look. The edges are slicked and smooth, adding to the cuff's overall refined appearance. Sturdy yet comfortable, this high-quality leather cuff is a special piece you'll love wearing every day.",
    images: [
      "https://r.resimlink.com/SAtTKun.jpg",
      "https://r.resimlink.com/OJVWf.jpg",
      "https://r.resimlink.com/OVScr-TjovnG.jpg",
      "https://r.resimlink.com/SMo5fp1q.jpg",
      "https://r.resimlink.com/pcKFzYv2Vf4.jpg",
    ],
    categories: ["bracelet", "cuff", "leather", "rock", "gothic"],
    link: "https://www.etsy.com/listing/1571295621/blackie-frontman-rockstar-double-straps?click_key=888390b1cb367ca5fc53d0a12b5f1cd340d862d4%3A1571295621&click_sum=4cbc3ccb&ref=shop_home_recs_4&frs=1",
    bestSeller: true,
  }),

  // Bracelet - Leather Wrist Cuff Swing Hook Closure
  createProduct({
    title: "Leather Wrist Cuff Swing Hook Closure",
    description:
      "Discover the elegance of our handmade natural veg-tanned leather cuff. Each piece is meticulously hand-tooled and stamped, evoking the timeless beauty of drum motifs. Our dedication to traditional leather crafting techniques ensures no electric tools are used, preserving the authenticity of the process.\n\n" +
      "This cuff is hand-dyed in a rich dark brown/tan hue, then carefully distressed and hand-rubbed with a custom varnish to achieve a unique vintage look. The beautiful swing clasp not only adds to its aesthetic appeal but also provides a secure and comfortable fit. Stylish and comfortable, this leather cuff is a perfect addition to any wardrobe.",
    images: [
      "https://r.resimlink.com/Wolkzb4-T5Ke.jpg",
      "https://r.resimlink.com/hnOGBk.jpg",
      "https://r.resimlink.com/Wuctf8w4.jpg",
      "https://r.resimlink.com/Di6wl7fzT9u.jpg",
      "https://r.resimlink.com/op_T07UrGV.jpg",
      "https://r.resimlink.com/iYcl7zNBZU5.jpg",
    ],
    categories: ["bracelet", "cuff", "leather", "handmade", "vintage"],
    link: "https://www.etsy.com/listing/1054181472/leather-wrist-cuff-swing-hook-closure?ref=shop_review",
    bestSeller: true,
  }),

  // Bracelet - Dragon Style Leather Bracelet Cuff
  createProduct({
    title: "Dragon Style Leather Bracelet Cuff",
    description:
      "Introducing a masterpiece in craftsmanship – a legendary retro video game-inspired wristband meticulously crafted to perfection. This exquisite piece features the iconic logo and motto skillfully embroidered onto top notch full veg-tanned leather. Every detail is a testament to unparalleled artistry; each texture is meticulously hand-stamped and painted, enhanced with a touch of special wax and sealed with a matte finisher for a timeless and natural looking.\n\n" +
      "Upon closer inspection, the intricate details come to life, showcasing the dedication and precision invested in its creation. The wristband is adorned with a matte black brass snap as a closing clasp, perfectly complementing the overall aesthetic. The back of the cuff is luxuriously lined with suede leather, ensuring not only aesthetic appeal but also unparalleled comfort.\n\n" +
      "This wristband boasts a full French-style hand saddle-stitched design, exemplifying the artisan's commitment to excellence. The edges are impeccably burnished and smoothed, adding a refined touch to its overall presentation. Inspired by the Mortal Kombat video game, this wristband is not just an accessory; it's a statement of quality, durability, and a tribute to the gaming legacy.\n\n" +
      "Elevate your style with a piece that transcends trends and stands as a true work of art. Don't miss the opportunity to own a wristband that goes beyond mere fashion – it's a symbol of lasting quality and craftsmanship that outshines even the most renowned brands.\n\n" +
      "Width: 5.8 cm · Leather thickness: 8oz · Custom colors available upon request.",
    images: [
      "https://r.resimlink.com/nZf0GY.jpg",
      "https://r.resimlink.com/OBNZSv.jpg",
      "https://r.resimlink.com/bYwtu.jpg",
      "https://r.resimlink.com/XH07bjNl.jpg",
      "https://r.resimlink.com/bEQ4udqVf.jpg",
    ],
    categories: ["bracelet", "cuff", "leather", "handmade", "gaming", "dragon"],
    link: "https://www.etsy.com/listing/1574202813/dragon-style-leather-bracelet-cuff-hand?click_key=7378fd7b48287fa9a256286e49afb085d4aa0ea1&click_sum=ad25146b&ref=shop_home_active_5&pro=1&frs=1&sts=1",
    bestSeller: false,
  }),
];
