/* ==========================================================================
   Determindle character data.
   Facts are fan-researched and kept deliberately simple. See DATA-NOTES.md
   for the rules behind each column and the entries worth double-checking.

   debut: 0 = UNDERTALE, 1-4 = DELTARUNE chapter
   game:  'Undertale' | 'Deltarune' | 'Both'
   List fields (species, home, role, fights) give a yellow "partial" when
   some, but not all, items overlap.
   ========================================================================== */
const DEBUT_LABEL = ['UT', 'Ch.1', 'Ch.2', 'Ch.3', 'Ch.4'];

const CHARACTERS = [
    // ----- UNDERTALE + DELTARUNE -----
    { name: 'Toriel', game: 'Both', debut: 0, species: ['Boss Monster', 'Goat'], home: ['Ruins', 'Hometown'], role: ['Boss', 'Parent'], fights: ['Fire Magic'] },
    { name: 'Sans', game: 'Both', debut: 0, species: ['Skeleton'], home: ['Snowdin', 'Hometown'], role: ['Boss', 'Shopkeeper'], fights: ['Bones', 'Blasters'] },
    { name: 'Undyne', game: 'Both', debut: 0, species: ['Fish'], home: ['Waterfall', 'Hometown'], role: ['Boss', 'Royal Guard'], fights: ['Spears'] },
    { name: 'Alphys', game: 'Both', debut: 0, species: ['Lizard'], home: ['Hotland', 'Hometown'], role: ['Scientist', 'Teacher'], fights: ['None'] },
    { name: 'Asgore', game: 'Both', debut: 0, species: ['Boss Monster', 'Goat'], home: ['New Home', 'Hometown'], role: ['Boss', 'Royalty', 'Parent'], fights: ['Trident', 'Fire Magic'] },
    { name: 'Monster Kid', game: 'Both', debut: 0, species: ['Lizard'], home: ['Waterfall', 'Hometown'], role: ['Townsfolk'], fights: ['None'] },
    { name: 'Annoying Dog', game: 'Both', debut: 0, species: ['Dog'], home: ['Snowdin', 'Hometown'], role: ['Cameo'], fights: ['None'] },

    // ----- UNDERTALE -----
    { name: 'Frisk', game: 'Undertale', debut: 0, species: ['Human'], home: ['Ruins'], role: ['Protagonist'], fights: ['Stick'] },
    { name: 'Chara', game: 'Undertale', debut: 0, species: ['Human'], home: ['New Home'], role: ['Fallen Child'], fights: ['Knife'] },
    { name: 'Flowey', game: 'Undertale', debut: 0, species: ['Flower'], home: ['Ruins'], role: ['Villain', 'Boss'], fights: ['Pellets', 'Vines'] },
    { name: 'Papyrus', game: 'Undertale', debut: 0, species: ['Skeleton'], home: ['Snowdin'], role: ['Boss', 'Royal Guard'], fights: ['Bones'] },
    { name: 'Asriel', game: 'Undertale', debut: 0, species: ['Boss Monster', 'Goat'], home: ['New Home'], role: ['Boss', 'Royalty'], fights: ['Star Magic', 'Sword'] },
    { name: 'Mettaton', game: 'Undertale', debut: 0, species: ['Robot', 'Ghost'], home: ['Hotland'], role: ['Boss', 'Celebrity'], fights: ['Lasers', 'Bombs'] },
    { name: 'Napstablook', game: 'Undertale', debut: 0, species: ['Ghost'], home: ['Ruins', 'Waterfall'], role: ['Miniboss', 'Musician'], fights: ['Tears'] },
    { name: 'Muffet', game: 'Undertale', debut: 0, species: ['Spider'], home: ['Hotland'], role: ['Boss', 'Shopkeeper'], fights: ['Spiders', 'Pet'] },
    { name: 'Grillby', game: 'Undertale', debut: 0, species: ['Fire Elemental'], home: ['Snowdin'], role: ['Shopkeeper'], fights: ['None'] },
    { name: 'Temmie', game: 'Undertale', debut: 0, species: ['Temmie'], home: ['Waterfall'], role: ['Shopkeeper', 'Enemy'], fights: ['None'] },
    { name: 'Mad Dummy', game: 'Undertale', debut: 0, species: ['Ghost'], home: ['Waterfall'], role: ['Miniboss'], fights: ['Dummies', 'Bombs'] },
    { name: 'Burgerpants', game: 'Undertale', debut: 0, species: ['Cat'], home: ['Hotland'], role: ['Shopkeeper'], fights: ['None'] },
    { name: 'Gerson', game: 'Undertale', debut: 0, species: ['Turtle'], home: ['Waterfall'], role: ['Shopkeeper'], fights: ['Hammer'] },
    { name: 'Froggit', game: 'Undertale', debut: 0, species: ['Frog'], home: ['Ruins'], role: ['Enemy'], fights: ['Flies'] },
    { name: 'Lesser Dog', game: 'Undertale', debut: 0, species: ['Dog'], home: ['Snowdin'], role: ['Enemy', 'Royal Guard'], fights: ['Spears'] },
    { name: 'Shyren', game: 'Undertale', debut: 0, species: ['Fish'], home: ['Waterfall'], role: ['Enemy', 'Musician'], fights: ['Music'] },

    // ----- DELTARUNE: Hometown (Light World) -----
    { name: 'Kris', game: 'Deltarune', debut: 1, species: ['Human'], home: ['Hometown'], role: ['Protagonist', 'Party Member'], fights: ['Sword'] },
    { name: 'Susie', game: 'Deltarune', debut: 1, species: ['Monster'], home: ['Hometown'], role: ['Party Member'], fights: ['Axe', 'Magic'] },
    { name: 'Noelle', game: 'Deltarune', debut: 1, species: ['Reindeer'], home: ['Hometown'], role: ['Party Member'], fights: ['Ring', 'Ice Magic'] },
    { name: 'Berdly', game: 'Deltarune', debut: 1, species: ['Bird'], home: ['Hometown'], role: ['Party Member', 'Boss'], fights: ['Lightning'] },
    { name: 'Rudy', game: 'Deltarune', debut: 1, species: ['Reindeer'], home: ['Hometown'], role: ['Parent', 'Townsfolk'], fights: ['None'] },
    { name: 'Catti', game: 'Deltarune', debut: 1, species: ['Cat'], home: ['Hometown'], role: ['Townsfolk'], fights: ['None'] },
    { name: 'Bratty', game: 'Deltarune', debut: 1, species: ['Alligator'], home: ['Hometown'], role: ['Townsfolk'], fights: ['None'] },

    // ----- DELTARUNE: Dark Worlds -----
    { name: 'Ralsei', game: 'Deltarune', debut: 1, species: ['Darkner', 'Goat'], home: ['Castle Town'], role: ['Party Member', 'Royalty'], fights: ['Scarf', 'Healing Magic'] },
    { name: 'Lancer', game: 'Deltarune', debut: 1, species: ['Darkner', 'Card'], home: ['Card Kingdom'], role: ['Villain', 'Royalty'], fights: ['Spades', 'Bike'] },
    { name: 'King', game: 'Deltarune', debut: 1, species: ['Darkner', 'Card'], home: ['Card Kingdom'], role: ['Villain', 'Boss', 'Royalty'], fights: ['Spades', 'Chains'] },
    { name: 'Rouxls Kaard', game: 'Deltarune', debut: 1, species: ['Darkner', 'Card'], home: ['Card Kingdom', 'Cyber City'], role: ['Villain'], fights: ['Worms'] },
    { name: 'Jevil', game: 'Deltarune', debut: 1, species: ['Darkner', 'Card'], home: ['Card Kingdom'], role: ['Secret Boss'], fights: ['Scythe', 'Card Suits'] },
    { name: 'K. Round', game: 'Deltarune', debut: 1, species: ['Darkner', 'Chess Piece'], home: ['Card Kingdom'], role: ['Boss'], fights: ['Body Slam'] },
    { name: 'Clover', game: 'Deltarune', debut: 1, species: ['Darkner', 'Card'], home: ['Card Kingdom'], role: ['Boss'], fights: ['Card Suits'] },
    { name: 'Seam', game: 'Deltarune', debut: 1, species: ['Darkner', 'Plush'], home: ['Card Kingdom'], role: ['Shopkeeper'], fights: ['None'] },
    { name: 'Rudinn', game: 'Deltarune', debut: 1, species: ['Darkner', 'Card'], home: ['Card Kingdom'], role: ['Enemy'], fights: ['Diamonds'] },
    { name: 'Hathy', game: 'Deltarune', debut: 1, species: ['Darkner', 'Card'], home: ['Card Kingdom'], role: ['Enemy'], fights: ['Hearts'] },
    { name: 'Starwalker', game: 'Deltarune', debut: 1, species: ['Darkner', 'Star'], home: ['Card Kingdom', 'Cyber City'], role: ['Cameo'], fights: ['Stars'] },
    { name: 'Queen', game: 'Deltarune', debut: 2, species: ['Darkner', 'Computer'], home: ['Cyber City'], role: ['Villain', 'Boss', 'Royalty'], fights: ['Electricity', 'Giant Robot'] },
    { name: 'Spamton', game: 'Deltarune', debut: 2, species: ['Darkner', 'Puppet'], home: ['Cyber City'], role: ['Shopkeeper', 'Secret Boss'], fights: ['Pipis', 'Heads'] },
    { name: 'Tasque Manager', game: 'Deltarune', debut: 2, species: ['Darkner', 'Robot'], home: ['Cyber City'], role: ['Miniboss'], fights: ['Whip'] },
    { name: 'Swatchling', game: 'Deltarune', debut: 2, species: ['Darkner', 'Bird'], home: ['Cyber City'], role: ['Enemy', 'Butler'], fights: ['Paint'] },
    { name: 'Addison', game: 'Deltarune', debut: 2, species: ['Darkner', 'Mannequin'], home: ['Cyber City'], role: ['Shopkeeper'], fights: ['Ads'] },
    { name: "Sweet Cap'n Cakes", game: 'Deltarune', debut: 2, species: ['Darkner', 'Musician'], home: ['Cyber City'], role: ['Miniboss', 'Musician'], fights: ['Music'] },
    { name: 'Werewire', game: 'Deltarune', debut: 2, species: ['Darkner', 'Puppet'], home: ['Cyber City'], role: ['Enemy'], fights: ['Wires'] },
    { name: 'Tenna', game: 'Deltarune', debut: 3, species: ['Darkner', 'TV'], home: ['TV World'], role: ['Villain', 'Boss', 'Celebrity'], fights: ['Game Shows'] },
    { name: 'Roaring Knight', game: 'Deltarune', debut: 3, species: ['Unknown'], home: ['Unknown'], role: ['Villain', 'Boss'], fights: ['Sword'] },
    { name: 'Titan', game: 'Deltarune', debut: 4, species: ['Titan'], home: ['Dark Sanctuary'], role: ['Boss'], fights: ['Darkness'] }
];

/* Short original dialogue shown when a character is the answer. Not quotes. */
const QUIPS = {
    'Spamton': '* NOW\'S YOUR CHANCE TO BE A [[GUESSER OF THE DAY]].',
    'Lancer': '* Ho ho ho! You found me! That makes YOU the bad guy!',
    'Ralsei': '* (You feel... fluffy.)',
    'Susie': '* Susie is already halfway out of the door.',
    'Sans': '* you guessed it. that\'s pretty humerus.',
    'Papyrus': '* NYEH! A PUZZLE SOLVED BY A HUMAN?!',
    'Jevil': '* NOW IT\'S YOUR TURN TO PICK A NUMBER.',
    'Annoying Dog': '* The dog absorbed the puzzle. Wait, you still won.',
    'Queen': '* Congratulations. Have A Glass Of Water.',
    'Tenna': '* AND THE WINNER IS... YOU! (studio audience goes wild)',
    'Kris': '* (Your SOUL quietly approves.)',
    'Starwalker': '* You are the Original Guesser.',
    'Temmie': '* hOI!! u guessd it!!!',
    'Toriel': '* You did well, my child. Butterscotch, or cinnamon?',
    'Flowey': '* Howdy! You won. Don\'t get used to it.'
};
