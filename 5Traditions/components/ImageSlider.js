function ImageSlider() {
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [fadeIn, setFadeIn] = React.useState(false);
  const cardRef = React.useRef(null);

  const images = [
    "https://pub-8aa68faf4a914c588fc08c804a0cbba4.r2.dev/Abaddon%2C%20Lord%20of%20Decay.png",
    "https://pub-8aa68faf4a914c588fc08c804a0cbba4.r2.dev/Asmodeus%2C%20Soul%20Devourer.png",
    "https://pub-8aa68faf4a914c588fc08c804a0cbba4.r2.dev/Astaroth%2C%20Harbinger%20of%20Ruin.png",
    "https://pub-8aa68faf4a914c588fc08c804a0cbba4.r2.dev/Azazel%2C%20Herald%20of%20Despair.png",
    "https://pub-8aa68faf4a914c588fc08c804a0cbba4.r2.dev/Baal%2C%20Prince%20Of%20Blight.png",
    "https://pub-8aa68faf4a914c588fc08c804a0cbba4.r2.dev/Beelzebub%2C%20Bringer%20of%20Pestilence.png",
    "https://pub-8aa68faf4a914c588fc08c804a0cbba4.r2.dev/Belial%2C%20Eternal%20Tormentor.png",
    "https://pub-8aa68faf4a914c588fc08c804a0cbba4.r2.dev/Belphegor%2C%20Fiend%20of%20the%20Pit.png",
    "https://pub-8aa68faf4a914c588fc08c804a0cbba4.r2.dev/Dagon%2C%20Voice%20of%20the%20Deep.png",
    "https://pub-8aa68faf4a914c588fc08c804a0cbba4.r2.dev/Foras%2C%20Plaguebearer.png",
    "https://pub-8aa68faf4a914c588fc08c804a0cbba4.r2.dev/Leviathan%2C%20Warden%20of%20Abyss.png",
    "https://pub-8aa68faf4a914c588fc08c804a0cbba4.r2.dev/Lilith%2C%20Queen%20of%20Night.png",
    "https://pub-8aa68faf4a914c588fc08c804a0cbba4.r2.dev/Mammon%2C%20Corruptor%20of%20Flesh.png",
    "https://pub-8aa68faf4a914c588fc08c804a0cbba4.r2.dev/Marbas%2C%20Twilight%20Beast.png",
    "https://pub-8aa68faf4a914c588fc08c804a0cbba4.r2.dev/Moloch%2C%20Idol%20of%20Blood.png",
    "https://pub-8aa68faf4a914c588fc08c804a0cbba4.r2.dev/Orobas%2C%20Oathbreaker.png",
    "https://pub-8aa68faf4a914c588fc08c804a0cbba4.r2.dev/Paimon%2C%20Keeper%20of%20Secrets.png",
    "https://pub-8aa68faf4a914c588fc08c804a0cbba4.r2.dev/Phenex%2C%20Ashen%20Phoenix.png",
    "https://pub-8aa68faf4a914c588fc08c804a0cbba4.r2.dev/Verrine%2C%20Shadow%20of%20Greed.png",
    "https://pub-8aa68faf4a914c588fc08c804a0cbba4.r2.dev/Vine%2C%20Crown%20of%20Thorns.png"
  ];

  const titles = [
    "Abaddon", "Asmodeus", "Astaroth", "Azazel", "Baal",
    "Beelzebub", "Belial", "Belphegor", "Dagon", "Foras",
    "Leviathan", "Lilith", "Mammon", "Marbas", "Moloch",
    "Orobas", "Paimon", "Phenex", "Verrine", "Vine"
  ];

  const statuses = [
    "Lord of Decay", "Soul Devourer", "Harbinger of Ruin", "Herald of Despair", "Prince of Blight",
    "Bringer of Pestilence", "Eternal Tormentor", "Fiend of the Pit", "Voice of the Deep", "Plaguebearer",
    "Warden of Abyss", "Queen of Night", "Corruptor of Flesh", "Twilight Beast", "Idol of Blood",
    "Oathbreaker", "Keeper of Secrets", "Ashen Phoenix", "Shadow of Greed", "Crown of Thorns"
  ];

  const traditions = [
    {
      christian: "Abaddon is named in Revelation 9:11 as the angel of the bottomless pit, commanding locusts with scorpion tails.",
      occult: "A destroying angel associated with the abyss, invoked in rituals concerning endings and dissolution.",
      dante: "Aligns with Hell's deeper circles where destruction and decay are eternal punishments.",
      kabbalah: "Represents the qliphothic force of dissolution that opposes divine creation and order.",
      modern: "A psychopomp figure facilitating transformation through destruction, ruling wastelands of ruin."
    },
    {
      christian: "Appears in the Book of Tobit as the demon who kills seven husbands before being bound by Raphael.",
      occult: "King of Hell commanding seventy-two legions, teaching mathematics and the crafts of invisibility.",
      dante: "Belongs to the second circle where the lustful are eternally buffeted by violent winds.",
      kabbalah: "King of demons who seized Solomon's throne, ruling the realm of impurity (Sitra Achra).",
      modern: "Patron of gamblers granting hidden treasures, depicted as a calculating archdevil of contracts."
    },
    {
      christian: "A fallen Seraphim or Throne who appears beautiful but carries the stench of corruption.",
      occult: "Great Duke commanding forty legions, appearing as an ugly angel teaching liberal sciences.",
      dante: "Inhabits deeper circles of fraud and treachery, punished for betraying divine truth.",
      kabbalah: "Derives from Astarte, representing corruption of feminine divine power into shadow.",
      modern: "Keeper of forbidden knowledge revealing spiritual downfall, an androgynous tempter."
    },
    {
      christian: "One of the Watchers who taught forbidden knowledge and is bound until Judgment Day.",
      occult: "Carries Hell's standard, teaching metallurgy, weapons, and arts leading to vanity.",
      dante: "Among fraudsters in the eighth circle who corrupted humanity through false teaching.",
      kabbalah: "The scapegoat demon of Yom Kippur, a prince of qliphoth associated with Geburah.",
      modern: "Misunderstood rebel who brought enlightenment, a tragic fallen angel who loved humanity."
    },
    {
      christian: "False Canaanite god transformed into Baalzebub, a high-ranking demon prince.",
      occult: "First king of Hell ruling eastern regions, appearing with three heads granting invisibility.",
      dante: "False gods punished among heretics in burning tombs for leading souls from worship.",
      kabbalah: "Storm god opposing monotheism, representing false mercy without divine structure.",
      modern: "Reclaimed as agricultural deity or portrayed as demon lord commanding pestilence."
    },
    {
      christian: "Prince of demons in the New Testament, ranked second only to Satan himself.",
      occult: "Lord of the Flies associated with disease, decay, and necromantic revelation.",
      dante: "Placed in Hell's lowest regions, used as synonym for Satan frozen in ice.",
      kabbalah: "Prince of qliphoth associated with spiritual purity's pollution and corruption.",
      modern: "Patron of gluttony ruling physical appetites, Satan's calculating second-in-command."
    },
    {
      christian: "Opposite of Christ representing worthlessness, leading Sons of Darkness in battle.",
      occult: "Beautiful fallen angel commanding eighty legions, granting power but demanding sacrifice.",
      dante: "Among the treacherous in the ninth circle, representing ultimate betrayal of goodness.",
      kabbalah: "Qliphothic force opposing Tiphereth, representing absence of beauty and harmony.",
      modern: "Master of psychological torment exploiting mortal weaknesses with surgical precision."
    },
    {
      christian: "Associated with Baal-Peor, corrupting through laziness and temptation of riches.",
      occult: "Demon of sloth offering wealth in exchange for souls, appearing on a toilet.",
      dante: "Among the slothful in the fourth circle, representing waste of divine gifts.",
      kabbalah: "Represents qliphothic distortion of Yesod, perverting spiritual foundation.",
      modern: "Patron of inventors and con artists providing shortcuts through questionable means."
    },
    {
      christian: "Philistine fish-god transformed into maritime demon of corruption from the sea.",
      occult: "Commands knowledge of deep places, invoked for naval affairs and submerged secrets.",
      dante: "False god consigned among heretics, representing idolatry over true faith.",
      kabbalah: "Represents spiritual pollution and chaotic waters before creation's order.",
      modern: "Lovecraftian aquatic entity commanding sea monsters and madness-inducing songs."
    },
    {
      christian: "Fallen Throne angel associated with causing illness and forbidden knowledge.",
      occult: "Great president commanding twenty-nine legions, teaching logic and herb virtues.",
      dante: "Among fraudulent false teachers corrupting wisdom in the eighth circle.",
      kabbalah: "Corrupts divine wisdom into cunning manipulation for selfish gain.",
      modern: "Scholarly demon collecting forbidden lore of lost civilizations and languages."
    },
    {
      christian: "Terrifying sea creature symbolizing chaos and limits of human power.",
      occult: "Crown prince ruling watery regions, invoked for sea travel and tempests.",
      dante: "Monster of chaos aligned with frozen traitors, Hell's entrance metaphor.",
      kabbalah: "Great serpent destined for messianic banquet, qliphothic shell of primordial chaos.",
      modern: "Colossal sea serpent representing water element, commanding underwater realms."
    },
    {
      christian: "Night demon of desolation, seductress of men and strangler of infants.",
      occult: "Adam's first wife who fled Eden, mother of demons invoked for empowerment.",
      dante: "Among the lustful or violent, representing pride and disobedience to order.",
      kabbalah: "Queen of demons opposing Shekhinah, consort of Samael in qliphothic realms.",
      modern: "Symbol of female autonomy and liberation, vampire progenitor commanding nocturnal spirits."
    },
    {
      christian: "Personification of wealth in Gospels, demon prince of greed and materialism.",
      occult: "Demon of avarice carrying Hell's wealth, corrupting souls through riches.",
      dante: "Influences the fourth circle where avaricious roll weights in eternal conflict.",
      kabbalah: "Qliphothic distortion of Netzach, corrupting victory into ruthless acquisition.",
      modern: "Demon of capitalism and corporate greed, Hell's treasurer trading in souls."
    },
    {
      christian: "Fallen celestial associated with disease's dual nature of harm and healing.",
      occult: "Great president appearing as lion, teaching mechanical arts and controlling disease.",
      dante: "Among fraudulent healers using divine gifts for deception and manipulation.",
      kabbalah: "Corrupts healing mercy into disease, shadow of healer inflicting suffering.",
      modern: "Transformation demon revealing mechanical secrets, plague lord commanding pestilence."
    },
    {
      christian: "Ammonite god demanding child sacrifice, ultimate perversion of parenthood.",
      occult: "Prince associated with fire and war, demanding blood for destructive ambition.",
      dante: "Among the violent for representing murder of innocents against God.",
      kabbalah: "Opposes Binah, representing destruction of potential and perverted understanding.",
      modern: "Demon of ruthless ambition, brazen idol feeding on suffering and sacrifice."
    },
    {
      christian: "Fallen angel representing corruption of truth and breaking sacred promises.",
      occult: "Great prince appearing as horse-man, revealing truth while allegedly never deceiving.",
      dante: "Among treacherous oath-breakers, representing ultimate betrayal of trust.",
      kabbalah: "Corrupts Hod's glory, distorting communication into elaborate strategic lies.",
      modern: "Hell's keeper of oaths and contracts, ironically reliable among demon princes."
    },
    {
      christian: "Fallen angel of considerable power teaching forbidden arts and mysteries.",
      occult: "King of Hell appearing crowned on dromedary, teaching all sciences and secrets.",
      dante: "Among fraudsters corrupting wisdom into dangerous curiosity away from truth.",
      kabbalah: "Corrupts Chokmah into cunning, tempting forbidden knowledge leading to destruction.",
      modern: "Most knowledgeable demon sought by magicians, crowned king with musical accompaniment."
    },
    {
      christian: "Fallen Throne using beautiful poetry to mask demonic nature with false redemption.",
      occult: "Great marquis appearing as phoenix, teaching sciences while hoping to return to heaven.",
      dante: "Among fraudulent deceivers using beauty to mask sin and hypocrisy.",
      kabbalah: "Corrupts Netzach's eternity, turning eternal hope into false expectation and delusion.",
      modern: "Phoenix-demon whose beautiful songs contain corruptions, offering poisoned knowledge."
    },
    {
      christian: "Associated with demonic possession, corrupting temperance into restless impatience.",
      occult: "Demon corrupting patience into greed for immediate gratification and rashness.",
      dante: "Among avaricious or wrathful, demanding satisfaction while refusing proper timing.",
      kabbalah: "Corrupts Netzach's endurance into grasping impatience and destructive urgency.",
      modern: "Demon of digital age thriving on instant gratification and shortened attention spans."
    },
    {
      christian: "Fallen celestial associated with building towers in defiance of heaven.",
      occult: "Great king appearing as lion on horse, building and destroying at command.",
      dante: "Among proud or fraudulent, echoing Babel's pride in seeking forbidden understanding.",
      kabbalah: "Corrupts Geburah's strength into tyrannical building for rebellion, not glory.",
      modern: "Demon general building infernal fortresses, crowned with thorns in mockery of kingship."
    }
  ];

  React.useEffect(() => {
    const timer = setTimeout(() => setFadeIn(true), 100);
    return () => clearTimeout(timer);
  }, []);

  React.useEffect(() => {
    if (window.VanillaTilt) {
      window.VanillaTilt.init(document.querySelectorAll("[data-tilt]"));
    }
  }, [currentSlide]);

  // Dynamic glow effect
  React.useEffect(() => {
    const cardContainer = cardRef.current;
    if (!cardContainer) return;

    // Create the dynamic glow overlay
    const glowOverlay = document.createElement('div');
    glowOverlay.className = 'dynamic-glow-overlay';
    cardContainer.appendChild(glowOverlay);

    const handleMouseMove = (e) => {
      const rect = cardContainer.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const xPercent = (x / rect.width) * 100;
      const yPercent = (y / rect.height) * 100;
      
      cardContainer.style.setProperty('--mouse-x', `${xPercent}%`);
      cardContainer.style.setProperty('--mouse-y', `${yPercent}%`);
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const distance = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
      const maxDistance = Math.sqrt(Math.pow(centerX, 2) + Math.pow(centerY, 2));
      const intensity = Math.max(0.4, 1 - (distance / maxDistance) * 0.6);
      
      const offsetX = (x - centerX) * 0.15;
      const offsetY = (y - centerY) * 0.15;
      
      cardContainer.style.boxShadow = `
        0 0 0 3px rgba(255, 214, 102, ${0.7 * intensity}),
        0 0 40px 15px rgba(255, 214, 102, ${0.35 * intensity}),
        ${offsetX}px ${offsetY}px 100px 35px rgba(255, 214, 102, ${0.6 * intensity}),
        ${offsetX * 1.5}px ${offsetY * 1.5}px 120px 45px rgba(255, 180, 50, ${0.3 * intensity})
      `;
    };
    
    const handleMouseLeave = () => {
      cardContainer.style.boxShadow = '0 0 0 2px rgba(255, 214, 102, 0.4), 0 0 25px 8px rgba(255, 214, 102, 0.15)';
      cardContainer.style.setProperty('--mouse-x', '50%');
      cardContainer.style.setProperty('--mouse-y', '50%');
    };
    
    cardContainer.addEventListener('mousemove', handleMouseMove);
    cardContainer.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      cardContainer.removeEventListener('mousemove', handleMouseMove);
      cardContainer.removeEventListener('mouseleave', handleMouseLeave);
      if (glowOverlay.parentNode) {
        glowOverlay.remove();
      }
    };
  }, [currentSlide]);

  const handleSlideChange = (slideIndex) => {
    setCurrentSlide(slideIndex);
  };

  try {
    return (
      <div className={`slider-body ${fadeIn ? 'fade-in' : ''}`} data-name="image-slider" data-file="components/ImageSlider.js">
        <header className="slider-header">
          <div className="slider-header-inner">
            <div className="slider-logo"></div>
            <div className="slider-burger"></div>
            <nav className="slider-nav">
              <a className="active" href="#">Twenty</a>
              <a href="#">Demons</a>
              <a href="#">And</a>
              <a href="#">Traditions</a>
            </nav>
            <a href="#" className="donate-link">Lore</a>
          </div>
        </header>

        <main className="slider-main">
          <div className="slider-container">
            <div className="slider-content">
              <div className="meta">Demons</div>
              <h2 className="slide-title">{titles[currentSlide]}</h2>
              <div className="meta">Ego</div>

              <div className="slide-status">{statuses[currentSlide]}</div>
            </div>

            <div 
              ref={cardRef}
              className="card-container"
              style={{backgroundImage: `url('${images[currentSlide]}')`}}
              data-tilt 
              data-tilt-max="10" 
              data-tilt-speed="500" 
              data-tilt-perspective="1800" 
              data-tilt-glare 
              data-tilt-max-glare="0.1" 
              data-tilt-scale="1.03" 
              data-tilt-reset="true">

              <div className="inner-border-overlay" data-tilt-transform-element></div>
              <div className="content-area p-4 sm:p-5 lg:p-7" data-tilt-transform-element>
                <div className="gradient-overlay"></div>
              </div>
            </div>

            <div className="traditions-container">
              <h3 className="traditions-title">5 Traditions</h3>
              <div className="tradition-item">
                <span className="tradition-label">Christian:</span>
                <p className="tradition-text">{traditions[currentSlide].christian}</p>
              </div>
              <div className="tradition-item">
                <span className="tradition-label">Occult:</span>
                <p className="tradition-text">{traditions[currentSlide].occult}</p>
              </div>
              <div className="tradition-item">
                <span className="tradition-label">Dante:</span>
                <p className="tradition-text">{traditions[currentSlide].dante}</p>
              </div>
              <div className="tradition-item">
                <span className="tradition-label">Kabbalah:</span>
                <p className="tradition-text">{traditions[currentSlide].kabbalah}</p>
              </div>
              <div className="tradition-item">
                <span className="tradition-label">Modern:</span>
                <p className="tradition-text">{traditions[currentSlide].modern}</p>
              </div>
            </div>

            <div className="pagination">
              {images.map((_, index) => (
                <button
                  key={index}
                  className={currentSlide === index ? 'active' : ''}
                  onClick={() => handleSlideChange(index)}
                  data-slide={index}
                />
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  } catch (error) {
    console.error('ImageSlider component error:', error);
    return <div>Loading slider...</div>;
  }
}

