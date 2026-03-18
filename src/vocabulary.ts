export interface Word {
  id: string;
  french: string;
  german: string;
  category: string;
  type: 'word' | 'sentence';
}

export const vocabulary: Word[] = [
  // Unité 2 Volet 2 & 3 - Isolated Words
  { id: '1', french: 'le week-end', german: 'das Wochenende', category: 'Zeit', type: 'word' },
  { id: '2', french: "il/elle m'énerve", german: 'er/sie nervt mich', category: 'Ausdrücke', type: 'word' },
  { id: '3', french: 'une arrière-grand-mère', german: 'eine Urgroßmutter', category: 'Familie', type: 'word' },
  { id: '4', french: 'un arrière-grand-père', german: 'ein Urgroßvater', category: 'Familie', type: 'word' },
  { id: '5', french: 'il/elle habite', german: 'er/sie wohnt', category: 'Verben', type: 'word' },
  { id: '6', french: 'près', german: 'nah', category: 'Ort', type: 'word' },
  { id: '7', french: 'près de', german: 'in der Nähe von', category: 'Ort', type: 'word' },
  { id: '8', french: 'la pâtisserie', german: 'die Konditorei / das Gebäck', category: 'Ort', type: 'word' },
  { id: '10', french: 'parfois', german: 'manchmal', category: 'Häufigkeit', type: 'word' },
  { id: '11', french: 'un peu', german: 'ein bisschen', category: 'Menge', type: 'word' },
  { id: '12', french: 'quand même', german: 'trotzdem / dennoch', category: 'Ausdrücke', type: 'word' },
  { id: '13', french: 'la chambre', german: 'das Zimmer / Schlafzimmer', category: 'Haus', type: 'word' },
  { id: '14', french: 'un week-end sur deux', german: 'jedes zweite Wochenende', category: 'Zeit', type: 'word' },
  { id: '15', french: 'le problème', german: 'das Problem', category: 'Nomen', type: 'word' },
  { id: '18', french: 'pendant', german: 'während', category: 'Zeit', type: 'word' },
  { id: '19', french: 'les vacances', german: 'die Ferien', category: 'Zeit', type: 'word' },
  { id: '20', french: 'la Bretagne', german: 'die Bretagne', category: 'Ort', type: 'word' },
  { id: '21', french: 'écouter', german: 'zuhören / (an)hören', category: 'Verben', type: 'word' },
  { id: '22', french: 'regarder', german: 'ansehen / anschauen', category: 'Verben', type: 'word' },
  { id: '25', french: 'dessiner', german: 'zeichnen', category: 'Verben', type: 'word' },
  { id: '27', french: 'rigoler', german: 'lachen / kichern', category: 'Verben', type: 'word' },
  { id: '28', french: 'aimer', german: 'mögen / lieben', category: 'Verben', type: 'word' },
  { id: '30', french: 'jouer', german: 'spielen', category: 'Verben', type: 'word' },
  { id: '31', french: 'parler', german: 'sprechen', category: 'Verben', type: 'word' },
  { id: '35', french: 'toujours', german: 'immer', category: 'Häufigkeit', type: 'word' },
  { id: '36', french: 'souvent', german: 'oft', category: 'Häufigkeit', type: 'word' },
  { id: '38', french: 'loin', german: 'weit weg', category: 'Ort', type: 'word' },

  // Example Sentences from the pages
  { id: 's1', french: 'Le week-end, il est à Paris.', german: 'Am Wochenende ist er in Paris.', category: 'Sätze', type: 'sentence' },
  { id: 's2', french: "Mon frère, il m'énerve!", german: 'Mein Bruder, der nervt!', category: 'Sätze', type: 'sentence' },
  { id: 's3', french: "C'est ma chambre!", german: 'Das ist mein Zimmer!', category: 'Sätze', type: 'sentence' },
  { id: 's4', french: "Tu as un problème?", german: 'Hast du ein Problem?', category: 'Sätze', type: 'sentence' },
  { id: 's5', french: "C'est pour moi?", german: 'Ist das für mich?', category: 'Sätze', type: 'sentence' },
  { id: 's6', french: "Mes vacances sont super!", german: 'Meine Ferien sind super!', category: 'Sätze', type: 'sentence' },
  { id: 's7', french: "Mon oncle habite en Bretagne.", german: 'Mein Onkel wohnt in der Bretagne.', category: 'Sätze', type: 'sentence' },
  { id: 's8', french: "Qu'est-ce que tu fais?", german: 'Was machst du?', category: 'Sätze', type: 'sentence' },
  { id: 's9', french: "Est-ce que tu travailles?", german: 'Lernst du? / Arbeitest du?', category: 'Sätze', type: 'sentence' },
  { id: 's10', french: "Ils travaillent ensemble.", german: 'Sie arbeiten zusammen.', category: 'Sätze', type: 'sentence' },
  { id: 's11', french: "J'écoute souvent de la musique.", german: 'Ich höre oft Musik.', category: 'Sätze', type: 'sentence' },
  { id: 's12', french: "On regarde eine série?", german: 'Sehen wir uns eine Serie an?', category: 'Sätze', type: 'sentence' },
  { id: 's13', french: "Je dessine souvent des mangas.", german: 'Ich zeichne oft Mangas.', category: 'Sätze', type: 'sentence' },
  { id: 's14', french: "Les amis rigolent ensemble.", german: 'Die Freunde lachen zusammen.', category: 'Sätze', type: 'sentence' },
  { id: 's15', french: "J'aime les séries.", german: 'Ich mag Serien.', category: 'Sätze', type: 'sentence' },
  { id: 's16', french: "Les enfants jouent.", german: 'Die Kinder spielen.', category: 'Sätze', type: 'sentence' },
  { id: 's17', french: "Je joue souvent à Minecraft.", german: 'Ich spiele oft Minecraft.', category: 'Sätze', type: 'sentence' },
  { id: 's18', french: "Elle chatte sur Internet.", german: 'Sie chattet im Internet.', category: 'Sätze', type: 'sentence' },
  { id: 's19', french: "Noé et Gabin sont à l'école.", german: 'Noé und Gabin sind in der Schule.', category: 'Sätze', type: 'sentence' },
  { id: 's20', french: "Tu as des frères et sœurs?", german: 'Hast du Geschwister?', category: 'Sätze', type: 'sentence' },
  { id: 's21', french: "J'ai un frère / une sœur.", german: 'Ich habe einen Bruder / eine Schwester.', category: 'Sätze', type: 'sentence' },
  { id: 's22', french: "Je n'ai pas de frères et sœurs.", german: 'Ich habe keine Geschwister.', category: 'Sätze', type: 'sentence' },
  { id: 's23', french: "Ils/Elles ont quel âge?", german: 'Wie alt sind sie?', category: 'Sätze', type: 'sentence' },
  { id: 's24', french: "J'ai un chien / deux tortues.", german: 'Ich habe einen Hund / zwei Schildkröten.', category: 'Sätze', type: 'sentence' },
  { id: 's25', french: "Je voudrais un chat.", german: 'Ich möchte eine Katze.', category: 'Sätze', type: 'sentence' },
  { id: 's26', french: "Dans ma famille, nous sommes six.", german: 'In meiner Familie sind wir zu sechst.', category: 'Sätze', type: 'sentence' },
  { id: 's27', french: "À la maison, c'est un peu compliqué.", german: 'Zu Hause ist es etwas kompliziert.', category: 'Sätze', type: 'sentence' },
  { id: 's28', french: "Mes parents sont ensemble / séparés.", german: 'Meine Eltern sind zusammen / getrennt.', category: 'Sätze', type: 'sentence' },
];

