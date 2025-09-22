// --- Da Dumbphone Database ---
// a simple array of phone objects. might need to be turned into JSON later.
// properties are scored 1-10.
const phones = [
    {
        name: 'Nokia 3310 (2017)',
        description: 'The legend is back. Nearly indestructible and the battery lasts forever. It has Snake. Beware for fakes!',
        durability: 9,
        features: 4,
        battery: 9,
        style: 8,
        has4g: false,
        software: 'S30+',
    },
    {
        name: 'Light Phone II',
        description: 'The ultimate minimalist phone. E-ink screen, calls, texts, and optional tools like a calculator or hotspot. No social media, no browser.',
        durability: 4,
        features: 2,
        battery: 3,
        style: 9,
        has4g: true,
        software: 'LightOS'
    },
    {
        name: 'Punkt MP02',
        description: 'A premium, security-focused feature phone. Striking design, great tactile buttons, and basic tools. For the digital minimalist who values privacy.',
        durability: 6,
        features: 3,
        battery: 5,
        style: 10,
        has4g: true,
        software: 'Apostrophy OS'
    },
    {
        name: 'Cat S22 Flip',
        description: 'An Android-based flip phone built for warzones. It\'s waterproof, drop-proof, and you can run a few essential apps if you absolutely must. A good transition device.',
        durability: 10,
        features: 7,
        battery: 6,
        style: 2,
        has4g: true,
        software: 'Android Go'
    },
    {
        name: 'Kyocera DuraXV Extreme',
        description: 'Another rugged beast. This flip phone is for people who break things. Loud speakers, tactile buttons, and built to military standards.',
        durability: 10,
        features: 5,
        battery: 7,
        style: 1,
        has4g: true,
        software: 'Proprietary OS'
    },
        {
        name: 'The Boring Phone',
        description: 'A collaboration for maximum disconnection. It does the basics flawlessly and nothing more. A true statement piece for the anti-smartphone crowd.',
        durability: 7,
        features: 1,
        battery: 8,
        style: 7,
        has4g: true,
        software: 'S30+'
    },
    {
        name: 'Nokia 1100 (Classic)',
        description: 'The original brick. Does nothing but calls, texts, and play Snake. No internet, no distractions. A true relic for the purist.',
        durability: 10,
        features: 1,
        battery: 10,
        style: 6,
        has4g: false,
        software: 'Nokia OS'
    },
    {
        name: 'Alcatel Go Flip 3',
        description: 'A budget-friendly flip phone with 4G, a basic camera, and Google Assistant. For those who want a simple phone without breaking the bank.',
        durability: 5,
        features: 6,
        battery: 5,
        style: 4,
        has4g: true,
        software: 'KaiOS'
    },
    {
        name: 'Nokia 235 (2025)',
        description: 'A modern take on the classic candybar. 4G capable, with a simple camera but AAC support only. Perfect for those who want a straightforward experience. Larger screen than the 225',
        durability: 6,
        features: 5,
        battery: 6,
        style: 5,
        has4g: true,
        software: 'S30+'
    },
    {
        name: 'Nokia 225 (2024)',
        description: 'A refreshed version of the classic candybar. 4G capable, with a simple camera but no MP3 player. Perfect for those who want a straightforward experience. Looks like the 235 but smaller screen. Different than the 2020 model, which is faked often.',
        durability: 6,
        features: 5,
        battery: 6,
        style: 5,
        has4g: true,
        software: 'S30+'
    },
    {
        name: 'Nokia 215 (2024)',
        description: 'A basic feature phone with 4G, but no camera. Great for those who want a no-frills phone for calls and texts only. The 2024 model has a slightly larger screen than the 2019 version.',
        durability: 6,
        features: 3,
        battery: 6,
        style: 5,
        has4g: true,
        software: 'S30+'
    },
    {
        name: 'Nokia 105 (2023)',
        description: 'The most basic phone in Nokia\'s lineup. 2G only, no camera, no frills. Perfect for those who want a phone that just works for calls and texts.',
        durability: 5,
        features: 1,
        battery: 7,
        style: 4,
        has4g: false,
        software: 'Nokia OS'
    },
    {
        name: 'Sonim XP3',
        description: 'An ultra-rugged flip phone built for extreme conditions. Military-grade durability, loud speakers, and a long-lasting battery. For those who need a phone that can take a beating.',
        durability: 10,
        features: 4,
        battery: 8,
        style: 2,
        has4g: true,
        software: 'Proprietary OS'
    },
    {
        name: 'CAT B35',
        description: 'A rugged feature phone with 4G, a basic camera, and Google Assistant. Built to withstand tough environments while providing essential connectivity.',
        durability: 10,
        features: 6,
        battery: 7,
        style: 3,
        has4g: true,
        software: 'KaiOS'
    },
    {
        name: 'Doro 7030',
        description: 'A user-friendly flip phone designed for seniors. Large buttons, a simple interface, and essential features like a camera and emergency button.',
        durability: 5,
        features: 5,
        battery: 6,
        style: 4,
        has4g: true,
        software: 'KaiOS'
    },
    {
        name: 'Nokia 6300 4G',
        description: 'A modern classic. A candybar phone with 4G, a simple camera, and Google Assistant. For those who want a straightforward experience with a touch of nostalgia.',
        durability: 6,
        features: 6,
        battery: 6,
        style: 6,
        has4g: true,
        software: 'KaiOS'
    },
    {
        name: 'Nokia 800 Tough',
        description: 'A rugged candybar phone built to withstand harsh conditions. 4G capable, with a basic camera and long battery life. For those who need a durable phone for outdoor adventures.',
        durability: 10,
        features: 5,
        battery: 8,
        style: 3,
        has4g: true,
        software: 'KaiOS'
    },
    {
        name: 'Nokia 2720 Flip',
        description: 'A modern flip phone with 4G, a simple camera, and Google Assistant. Combines nostalgia with essential features for a straightforward experience.',
        durability: 6,
        features: 6,
        battery: 6,
        style: 5,
        has4g: true,
        software: 'KaiOS'
    },
    {
        name: 'Nokia 8110 4G',
        description: 'The iconic "banana phone" is back. A slider phone with 4G, a simple camera, and Google Assistant. For those who want a unique look with essential features. Keypad is kind of shoddy. Be wary of fakes.',
        durability: 5,
        features: 6,
        battery: 5,
        style: 8,
        has4g: true,
        software: 'KaiOS'
    },
    {
        name: 'HMD Barbie Phone',
        description: 'A fun, pink feature phone with 4G, a simple camera, and basic apps. The specs and operating system vary by region. KaiOS in the US, standard S30+ elsewhere.',
        durability: 4,
        features: 5,
        battery: 5,
        style: 7,
        has4g: true,
        software: 'KaiOS/S30+'
    },
    {
        name: 'Nokia 3210 (2024)',
        description: 'A reimagining of the classic 3210. A candybar phone with 4G, a simple camera, awesome looks, and Snake. A true relic for the purist.',
        durability: 7,
        features: 4,
        battery: 7,
        style: 9,
        has4g: true,
        software: 'S30+'
    },
    {
        name: 'Nokia 8000 4G',
        description: 'A stylish candybar phone with 4G, a simple camera, and Google Assistant. For those who want a straightforward experience with a touch of elegance.',
        durability: 6,
        features: 6,
        battery: 6,
        style: 8,
        has4g: true,
        software: 'KaiOS'
    }
];

// --- DOM elements ---
const sliders = {
    durability: document.getElementById('durability'),
    features: document.getElementById('features'),
    battery: document.getElementById('battery'),
    style: document.getElementById('style'),
};

const labels = {
    durability: document.getElementById('durability-label'),
    features: document.getElementById('features-label'),
    battery: document.getElementById('battery-label'),
    style: document.getElementById('style-label'),
};

const resultsContainer = document.getElementById('results-container');
const toggle4gButton = document.getElementById('toggle-4g');

let filter4G = false;

const labelText = {
    durability: ['Pocket Lint', 'Careful', 'Sturdy', 'Survives a drop', 'Brick-like', 'Indestructible'],
    features: ['Calls/Texts ONLY', 'The Basics', 'A little more', 'Enjoy some beats', 'Snap some pics', 'Has Snake'],
    style: ['Ugly Brick', 'Functional', 'Utilitarian', 'Discrete', 'Retro Cool', 'Designer Piece'],
    battery: ['Charge Daily', 'A Few Days', 'Lasts for Days', 'A Week+', 'Charge Monthly', 'Forget the Charger'],
};

// --- core logic ---

function updateSliderLabel(sliderId, value) {
    const index = Math.min(Math.floor((value - 1) / 2), labelText[sliderId].length - 1);
    labels[sliderId].textContent = labelText[sliderId][index];
}

function findBestMatches() {
    const preferences = {
        durability: parseInt(sliders.durability.value, 10),
        features: parseInt(sliders.features.value, 10),
        battery: parseInt(sliders.battery.value, 10),
        style: parseInt(sliders.style.value, 10),
    };

    let candidatePhones = phones;

    if (filter4G) {
        candidatePhones = phones.filter(phone => phone.has4g);
        toggle4gButton.classList.add('active');
    } else {
        toggle4gButton.classList.remove('active');
    }

    const scoredPhones = candidatePhones.map(phone => {
        // Calculate a "distance" score. Lower is better.
        const score = 
            Math.abs(phone.durability - preferences.durability) +
            Math.abs(phone.features - preferences.features) +
            Math.abs(phone.battery - preferences.battery) +
            Math.abs(phone.style - preferences.style);
        
        return { ...phone, score };
    });

    // sort phones by score, ascending
    scoredPhones.sort((a, b) => a.score - b.score);
    displayResults(scoredPhones.slice(0, 6)); // display top 6 matches
}

function displayResults(matches) {
    resultsContainer.innerHTML = ''; // clear

    if (matches.length === 0) {
        resultsContainer.innerHTML = '<p>No clear match. Adjust your needs and try again.</p>';
        return;
    }

    matches.forEach(phone => {
        const phoneDiv = document.createElement('div');
        phoneDiv.className = 'p-4 border-2 border-black bg-white';

        // generate image filename from phone name for pics
        const imageName = phone.name.replace(/[^a-zA-Z0-9]/g, '_') + '.jpg';
        const imagePath = `images/${imageName}`;

        phoneDiv.innerHTML = `
            <div class="flex flex-col sm:flex-row gap-4">
                <img src="${imagePath}" alt="${phone.name}" class="drawing-filter w-32 h-32 object-contain self-center sm:self-start bg-gray-100" onerror="this.style.display='none'">
                <div>
                    <h4 class="text-xl font-bold">${phone.name}</h4>
                    <p>${phone.description}</p>
                    <p class="text-sm mt-2 font-bold">OS: <span class="font-normal">${phone.software}</span> | 4G Capable: <span class="font-normal">${phone.has4g ? 'Yes' : 'No'}</span></p>
                </div>
            </div>
        `;
        resultsContainer.appendChild(phoneDiv);
    });
}

// --- event Listeners ---
Object.keys(sliders).forEach(key => {
    sliders[key].addEventListener('input', () => {
        updateSliderLabel(key, sliders[key].value);
        findBestMatches();
    });
});

toggle4gButton.addEventListener('click', () => {
    filter4G = !filter4G; // toggle the filter state
    findBestMatches();
});

// --- List Phones from Database Button ---
const listDbPhonesButton = document.getElementById('list-db-phones');
if (listDbPhonesButton) {
    listDbPhonesButton.addEventListener('click', () => {
        fetch('phones.json')
            .then(response => response.json())
            .then(dbPhones => {
                // Display all phones from the database
                displayDbPhones(dbPhones);
            })
            .catch(() => {
                resultsContainer.innerHTML = '<p>Could not load database phones.</p>';
            });
    });
}

function displayDbPhones(dbPhones) {
    resultsContainer.innerHTML = '';
    if (!dbPhones || dbPhones.length === 0) {
        resultsContainer.innerHTML = '<p>No phones found in the database.</p>';
        return;
    }
    dbPhones.forEach(phone => {
        const phoneDiv = document.createElement('div');
        phoneDiv.className = 'p-4 border-2 border-black bg-white';
        phoneDiv.innerHTML = `
            <div class="flex flex-col sm:flex-row gap-4">
                <img src="${phone.image}" alt="${phone.model}" class="drawing-filter w-32 h-32 object-contain self-center sm:self-start bg-gray-100">
                <div>
                    <h4 class="text-xl font-bold">${phone.model}</h4>
                    <p class="text-sm mt-2 font-bold">Announced: <span class="font-normal">${phone.announced || 'Unknown'}</span></p>
                    <p class="text-sm">Display: <span class="font-normal">${phone.features.display}</span> | Battery: <span class="font-normal">${phone.features.battery}</span> | Storage: <span class="font-normal">${phone.features.storage}</span></p>
                    <a href="https://www.gsmarena.com/${phone.link}" target="_blank" class="text-blue-600 underline">View on GSMArena</a>
                </div>
            </div>
        `;
        resultsContainer.appendChild(phoneDiv);
    });
}

// --- initial Load ---
// run once on page load to populate the initial results
findBestMatches();
Object.keys(sliders).forEach(key => updateSliderLabel(key, sliders[key].value));
