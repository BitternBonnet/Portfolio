var showAndTell = [
    {
        "img": "large-harvest-helmet.png",
        "title": "Harvest Helmet",
        "desc": "Constructed entirely from scrap/on-hand materials in three layers: (1) cardboard triangles joined with fabric strips and hot glue, (2) newspaper and PVA glue, (3) several coats of brown acrylic paint with metallic acrylics layered on top.\nCreated for Project Renway with the rolls Knight/Botanical/Warm Tones.", 
    },
    {
        "img": "large-mchs-gown.png",
        "title": "1902 Wedding Gown",
        "desc": "Self-drafted wedding gown based on extant gown held in the McCleod County History Museum, worn for a rural Minnesotan wedding in January 1902. It features 85 hand-formed bow appliques."
    },
    {
        "img": "large-mchs-accessories.png",
        "title": "Victorian Accessories",
        "desc": "1. Wedding veil based on example in the McCleod County History Museum, worn for a rural Minnesotan wedding in January 1902.\n2. New ~1903 corset (TVE01) and combinations (TVE02). Not pictured: self-drafted Edwardian petticoats."
    }, 
    {
        "img": "large-brown-suit.png",
        "title": "Pinstripe Walking Suit",
        "desc": "After fashions of ~1895. Vest pattern is TV499 and skirt was self-drafted off of period diagrams. "
    },
    {
        "img": "large-misc.png",
        "title": "Miscellaneous Sewing Projects",
        "desc": "1. Fleece bathrobe, two pairs of halloween pajama pants, and a matching sleep mask. (all self-drafted)\n2. 1930s-repro mushroom-print blouse (Wearing History's Smooth Sailing) and pleated shorts (Wearing History's Rita).\n3. 1950s-repro acorn-print blouse (Vintage Sewing Pattern Company's Gambit)."
    },
    {
        "img": "large-catacomb.png",
        "title": "Catacomb Gown",
        "desc": `Lace and chiffon overdress and black satin underdress both self-drafted after the styles of late-1930s eveningwear.\n(Completed in quite a rush. I was working with a very limited yardage of the lace -- from Joann -- and in many places the edges have been precisely cut, melted, pieced together, and stitched to the sheer layer below in order to form large enough panels!)`
    },
    {
        "img": "large-otgw.png",
        "title": "Over the Garden Wall Stuff",
        "desc": "1. Wirt's Cape - self-drafted and made from stash fabrics.\n2. Enoch hanging decoration\n3. Greg's Hat - self-drafted and made from starched felt and aluminum foil."
    }

];

var slideCount = showAndTell.length;

var prevPhoto = slideCount - 1;
var currentPhoto = 0;
var nextPhoto = 1;


onload = function() {
    setPhotos();

    document.getElementById("prev-image").addEventListener("click", () => changeSlides(-1));
    document.getElementById("next-image").addEventListener("click", () => changeSlides(1));
}

function changeSlides(direction) {
    prevPhoto = (prevPhoto + direction + slideCount) % slideCount;
    currentPhoto = (currentPhoto + direction + slideCount) % slideCount;
    nextPhoto = (nextPhoto + direction + slideCount) % slideCount;
    
    setPhotos();
}

function setPhotos() {
    document.getElementById("main-fashion-content-img").src = `images/${showAndTell[currentPhoto].img}`;
    document.getElementById("main-fashion-content-title").innerText = showAndTell[currentPhoto].title;
    document.getElementById("main-fashion-content-desc").innerText = showAndTell[currentPhoto].desc;

    document.getElementById("prev-fashion-content-img").src = `images/${showAndTell[prevPhoto].img}`;
    document.getElementById("next-fashion-content-img").src = `images/${showAndTell[nextPhoto].img}`;
}

