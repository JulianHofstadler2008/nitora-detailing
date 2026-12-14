/** Alle zentralen Angaben und Bildquellen an einer Stelle bearbeiten. */
export const site = {
  name: 'NITORA Detailing Studio',
  shortName: 'NITORA',
  tagline: 'Automotive Detailing. Beyond clean.',
  // UNBEDINGT vor Veröffentlichung ergänzen:
  email: '',
  phone: '',
  instagram: '',
  location: '',
};

// Lizenzierte Unsplash-Beispielfotos (keine realen NITORA-Kundenarbeiten).
// Vor Livegang idealerweise durch eigene Studio-/Kundenfotos ersetzen.
export const photos = {
  hero: 'https://images.unsplash.com/photo-1760520830355-e6be53e41c2f?auto=format&fit=crop&w=2200&q=85',
  paint: 'https://images.unsplash.com/photo-1762684083661-4a459be4cebf?auto=format&fit=crop&w=1300&q=82',
  foam: 'https://images.unsplash.com/photo-1761312834150-4beefff097a7?auto=format&fit=crop&w=1300&q=82',
  leather: 'https://images.unsplash.com/photo-1757926331188-cffceee50760?auto=format&fit=crop&w=1300&q=82',
  studio: 'https://images.unsplash.com/photo-1744265568329-04d4edecff47?auto=format&fit=crop&w=1700&q=85',
  detail: 'https://images.unsplash.com/photo-1689258420472-2fa52fb3f69d?auto=format&fit=crop&w=1300&q=82',
  street: 'https://images.unsplash.com/photo-1652453822989-b1d345a866d8?auto=format&fit=crop&w=1300&q=82',
};

export const services = [
  {
    index: '01',
    tag: 'SURFACE / REFLECTION',
    name: 'Lackkorrektur',
    short: 'Wenn Licht wieder sauber über jede Kontur läuft.',
    description: 'Sorgfältige Lackanalyse und mehrstufige Aufbereitung nach Zustand. Im Mittelpunkt stehen Klarheit, Tiefe und ein stimmiges Finish.',
    image: photos.paint,
    alt: 'Reflexionen und Konturen eines dunklen Sportwagens',
    className: 'service--paint'
  },
  {
    index: '02',
    tag: 'SHIELD / PROTECTION',
    name: 'Versiegelung',
    short: 'Glanz bewahren. Oberflächen gezielt schützen.',
    description: 'Passender Oberflächenschutz für das Fahrzeug und seine Nutzung – von gepflegter Lackoberfläche bis zu langlebigeren Beschichtungskonzepten nach Absprache.',
    image: photos.studio,
    alt: 'Dunkler Sportwagen in einem Studio',
    className: 'service--coat'
  },
  {
    index: '03',
    tag: 'TOUCH / COMFORT',
    name: 'Interieur',
    short: 'Weil sich Qualität auch von innen anfühlt.',
    description: 'Detailorientierte Reinigung von Sitzen, Textilien, Kunststoffen und schwer erreichbaren Stellen – abgestimmt auf Materialien und Zustand.',
    image: photos.leather,
    alt: 'Detaillierte Ansicht eines hochwertigen Fahrzeuginnenraums',
    className: 'service--interior'
  },
  {
    index: '04',
    tag: 'CLEAN / RESET',
    name: 'Exterieur',
    short: 'Keine schnelle Wäsche. Ein durchdachter Reset.',
    description: 'Schonende Außenreinigung, Pflege von Felgen und Detailbereichen sowie ein Finish, das den Gesamteindruck wieder in den Vordergrund rückt.',
    image: photos.foam,
    alt: 'Dunkles Auto mit Schaum während der Außenwäsche',
    className: 'service--exterior'
  }
];
