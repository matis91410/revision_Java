import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  CheckCircle2,
  XCircle,
  Award,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  Terminal,
  Cpu,
  AlertTriangle,
  Bookmark,
  Play,
  FileCode2,
  Sparkles,
  Filter,
  HelpCircle,
  Trophy,
  RefreshCw,
  FolderTree,
  Code2,
  MessageSquareText,
  CheckSquare,
  Lightbulb,
  Coffee,
  Eye
} from 'lucide-react';

// ============================================================================
// DONNÉES PÉDAGOGIQUES : CHAPITRES DU COURS 1 & 2 (L3 MIAGE PARIS-SACLAY)
// ============================================================================
const CHAPTERS = [
  {
    id: 'CH1',
    number: 'Chapitre 1',
    title: 'Cadre du module, Évaluation & Vocabulaire Java',
    pages: 'Pages 1–12, 48–50',
    description:
      'Organisation L3 MIAGE, calcul de la note finale (Examen/CCI), distinction Langage / API / JDK / JVM / JRE, éditions Java SE/EE/ME et typage statique.',
    color: 'indigo',
    badgeBg: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    accentText: 'text-indigo-700',
    accentBg: 'bg-indigo-600'
  },
  {
    id: 'CH2',
    number: 'Chapitre 2',
    title: 'Compilation, Bytecode, JVM & Exécution',
    pages: 'Pages 13–32',
    description:
      'Chaîne .java -> javac -> .class -> java, signature de main(String[] args), arguments CLI, rôle interne de la JVM (JIT HotSpot, Garbage Collector) et diagnostic des 4 types d’erreurs.',
    color: 'amber',
    badgeBg: 'bg-amber-100 text-amber-800 border-amber-200',
    accentText: 'text-amber-700',
    accentBg: 'bg-amber-600'
  },
  {
    id: 'CH3',
    number: 'Chapitre 3',
    title: 'Packages, API Standard & Bibliothèques',
    pages: 'Pages 33–40',
    description:
      'Applications multi-fichiers, packages standard (java.lang implicite, java.util, java.time, java.nio.file), lecture autonome de contrats API et déclaration de package.',
    color: 'emerald',
    badgeBg: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    accentText: 'text-emerald-700',
    accentBg: 'bg-emerald-600'
  },
  {
    id: 'CH4',
    number: 'Chapitre 4',
    title: 'Compilation séparée, Classpath & Diagnostic avancé',
    pages: 'Pages 41–55',
    description:
      'Option javac -d out, lancement java -cp out package.Classe, différence PATH vs classpath, archives JAR externes (: vs ;) et erreurs NoClassDefFoundError / UnsupportedClassVersionError.',
    color: 'rose',
    badgeBg: 'bg-rose-100 text-rose-800 border-rose-200',
    accentText: 'text-rose-700',
    accentBg: 'bg-rose-600'
  }
];

// ============================================================================
// BANQUE INITIALE DE 50 EXERCICES (CYCLE #1)
// Formats : 'qcm' (24), 'code_fill' (12), 'open_text' (8), 'code_challenge' (6)
// ============================================================================
const INITIAL_QUESTIONS = [
  // --------------------------------------------------------------------------
  // CHAPITRE 1 : CADRE DU MODULE, ÉVALUATION & VOCABULAIRE JAVA
  // --------------------------------------------------------------------------
  {
    id: 'ch1-qcm-1',
    type: 'qcm',
    chapter: 'CH1',
    difficulty: 'Fondamental',
    question:
      'Selon les modalités d’évaluation du module POO Java en L3 MIAGE, comment est calculée la note finale ?',
    options: [
      '0,50 × note d’examen + 0,50 × note de CCI',
      '0,60 × note d’examen + 0,40 × note de CCI (Quiz et TP notés)',
      '0,70 × note d’examen + 0,30 × note de projet',
      '100 % sur l’examen final, la CCI servant uniquement de bonus'
    ],
    correctIndex: 1,
    explanation:
      'La formule officielle du module (slide 3) est : Note finale = 0,60 × note d’examen + 0,40 × note de CCI. La CCI regroupe les quiz et TP notés réalisés pendant le module.',
    takeaway: 'Examen = 60 % | CCI (Quiz + TP notés) = 40 %.'
  },
  {
    id: 'ch1-qcm-2',
    type: 'qcm',
    chapter: 'CH1',
    difficulty: 'Fondamental',
    question:
      'Parmi les composants suivants de l’écosystème Java, lequel contient à la fois le compilateur (javac), les outils de développement (jar, javap, javadoc) et l’environnement d’exécution ?',
    options: [
      'La JVM (Java Virtual Machine)',
      'L’API Java SE uniquement',
      'Le JDK (Java Development Kit)',
      'Le JRE (Java Runtime Environment)'
    ],
    correctIndex: 2,
    explanation:
      'Le JDK (Java Development Kit) réunit les outils de développement (javac, jar, javap, javadoc) ainsi que l’environnement d’exécution (JVM + bibliothèques standard). Le JRE (terme historique) ne contenait que l’environnement de déploiement.',
    takeaway: 'JDK = Outils de développement + Environnement d’exécution (JVM + API).'
  },
  {
    id: 'ch1-qcm-3',
    type: 'qcm',
    chapter: 'CH1',
    difficulty: 'Piège classique',
    question:
      'Quelle affirmation décrit correctement le rôle du typage statique en Java ?',
    options: [
      'Il garantit que le programme ne produira jamais d’erreur logique ni d’exception à l’exécution',
      'Il permet au compilateur de détecter certaines incohérences de types avant même l’exécution du programme',
      'Il signifie qu’une variable ne peut jamais changer de valeur après sa déclaration',
      'Il dispense d’indiquer le type des paramètres dans les méthodes'
    ],
    correctIndex: 1,
    explanation:
      'Le typage statique vérifie la cohérence des types dès la compilation (javac). En revanche, la compilation ne garantit pas l’absence d’erreurs à l’exécution (ex. indice hors tableau) ni d’erreurs métier.',
    takeaway: 'Typage statique = détection précoce des erreurs de types par javac, mais ne garantit pas le résultat métier.'
  },
  {
    id: 'ch1-qcm-4',
    type: 'qcm',
    chapter: 'CH1',
    difficulty: 'Fondamental',
    question:
      'Dans le vocabulaire Java, à quoi correspond précisément une API (Application Programming Interface) ?',
    options: [
      'Au logiciel qui traduit le code source .java en bytecode .class',
      'À l’ensemble des services, types, méthodes et contrats documentés utilisables par le programme (ex. String, Arrays)',
      'À la machine physique sur laquelle s’exécute le système d’exploitation',
      'À l’outil en ligne de commande permettant de lancer une classe compilée'
    ],
    correctIndex: 1,
    explanation:
      'Une API (comme String, Arrays, LocalDate) fournit des bibliothèques de types et de méthodes réutilisables, accompagnés de leur contrat (préconditions, effets, exceptions).',
    takeaway: 'Langage = syntaxe (class, if, new) | API = bibliothèques de services (String, Arrays).'
  },
  {
    id: 'ch1-qcm-5',
    type: 'qcm',
    chapter: 'CH1',
    difficulty: 'Intermédiaire',
    question:
      'Quelle édition de la plateforme Java correspond au langage de base, aux outils et aux API fondamentales utilisés dans ce cours (repère Java 21) ?',
    options: [
      'Java ME (Micro Edition)',
      'Java EE / Jakarta EE (Enterprise Edition)',
      'Java SE (Standard Edition)',
      'Java Web Start / Applets'
    ],
    correctIndex: 2,
    explanation:
      'Java SE (Standard Edition) fournit le socle du langage, la JVM et les API standard. Jakarta EE (anciennement Java EE) cible les applications d’entreprise, tandis que Java ME vise les systèmes embarqués contraints.',
    takeaway: 'Java SE = socle standard (repère du cours : Java 21).'
  },
  {
    id: 'ch1-qcm-6',
    type: 'qcm',
    chapter: 'CH1',
    difficulty: 'Piège classique',
    question:
      'Concernant les modes de déploiement historiques comme les Applets Java et Java Web Start (javaws), quelle affirmation est exacte ?',
    options: [
      'Ce sont aujourd’hui les deux méthodes recommandées pour distribuer une application Java SE 21',
      'Ils ont été retirés des JDK modernes (à partir du JDK 11) et ne sont plus utilisés',
      'Ils remplacent la commande javac pour compiler les programmes',
      'Ils sont indispensables pour exécuter une méthode main en console'
    ],
    correctIndex: 1,
    explanation:
      'Comme précisé dans le cours (slides 12, 49 et 55), les applets et Java Web Start sont des technologies historiques retirées des JDK modernes depuis Java 11.',
    takeaway: 'Applets et Java Web Start = obsolètes et retirés des JDK modernes.'
  },
  {
    id: 'ch1-fill-1',
    type: 'code_fill',
    chapter: 'CH1',
    difficulty: 'Fondamental',
    question:
      'Complétez les associations entre chaque composant Java et son rôle exact dans la plateforme.',
    codeTemplate: `1. Règles syntaxiques pour écrire le programme (class, if, new)  -> [BLANK_0]
2. Bibliothèques de types et contrats utilisables (String, Arrays) -> [BLANK_1]
3. Outils de développement et de lancement (javac, java, jar)    -> [BLANK_2]
4. Chargement, vérification et exécution du bytecode            -> [BLANK_3]`,
    blanks: [
      {
        options: ['Langage Java', 'JVM', 'JRE', 'Bytecode'],
        correctIndex: 0
      },
      {
        options: ['Outils du JDK', 'API standard', 'Compilateur JIT', 'Classpath'],
        correctIndex: 1
      },
      {
        options: ['JVM', 'API Java SE', 'Outils du JDK', 'Garbage Collector'],
        correctIndex: 2
      },
      {
        options: ['JVM', 'javadoc', 'Langage Java', 'PATH'],
        correctIndex: 0
      }
    ],
    explanation:
      'Le mot « Java » recouvre 4 réalités distinctes : le langage (syntaxe), l’API (services/bibliothèques), les outils du JDK (javac, java...) et la JVM (exécution du bytecode).',
    takeaway: 'Ne confondez jamais le langage (syntaxe), l’API (bibliothèques), le JDK (outils) et la JVM (exécution).'
  },
  {
    id: 'ch1-fill-2',
    type: 'code_fill',
    chapter: 'CH1',
    difficulty: 'Intermédiaire',
    question:
      'Complétez l’architecture en couches de la plateforme Java (du haut vers le bas, slide 8).',
    codeTemplate: `Couche 1 (Sommet) : [BLANK_0]  (Code écrit par le développeur)
Couche 2          : [BLANK_1]  (Services des bibliothèques standard)
Couche 3          : [BLANK_2]  (Exécute le bytecode, adaptée à l'OS)
Couche 4 (Base)   : [BLANK_3]  (Matériel et système d'exploitation)`,
    blanks: [
      {
        options: ['MonProgramme.java', 'Hardware-Based Platform', 'Java Virtual Machine', 'Bytecode .class'],
        correctIndex: 0
      },
      {
        options: ['API', 'javac', 'OS', 'CPU'],
        correctIndex: 0
      },
      {
        options: ['Java Virtual Machine (JVM)', 'Éditeur de texte', 'javadoc', 'Archive ZIP'],
        correctIndex: 0
      },
      {
        options: ['Hardware-Based Platform', 'API Java SE', 'jar', 'package java.lang'],
        correctIndex: 0
      }
    ],
    explanation:
      'La plateforme Java (API + JVM) s’intercale entre l’application (MonProgramme.java) et la plateforme matérielle/système (Hardware-Based Platform).',
    takeaway: 'Plateforme Java = API + JVM au-dessus de l’OS et du matériel.'
  },
  {
    id: 'ch1-open-1',
    type: 'open_text',
    chapter: 'CH1',
    difficulty: 'Fondamental',
    question:
      'Question de fin de chapitre (Slide 52) : La compilation avec javac garantit-elle le bon résultat métier d’un programme Java ? Justifiez brièvement.',
    modelAnswer:
      'Non. La compilation (javac) vérifie uniquement la syntaxe et le typage statique du code source. Elle ne détecte ni les erreurs survenant à l’exécution (ex. indice hors tableau, argument manquant) ni les erreurs de logique ou de calcul métier (ex. une mauvaise formule mathématique qui compile sans erreur).',
    keywords: ['non', 'syntaxe', 'typage', 'exécution', 'métier'],
    explanation:
      'Un code syntaxiquement valide et bien typé peut tout à fait contenir une formule fausse (erreur métier) ou planter à l’exécution sur certaines entrées.',
    takeaway: 'Compilation réussie ≠ programme sans bug métier ni exception à l’exécution.'
  },
  {
    id: 'ch1-open-2',
    type: 'open_text',
    chapter: 'CH1',
    difficulty: 'Intermédiaire',
    question:
      'Quelle est la différence entre le JDK et le JRE (terme historique) ?',
    modelAnswer:
      'Le JDK (Java Development Kit) est l’environnement complet de développement : il inclut les outils pour créer, compiler et documenter des programmes (javac, jar, javap, javadoc) ainsi que l’environnement d’exécution. Le JRE (Java Runtime Environment) correspondait uniquement à l’environnement nécessaire pour exécuter un programme déjà compilé (la JVM et les bibliothèques standard), sans compilateur.',
    keywords: ['développement', 'javac', 'exécution', 'jvm', 'bibliothèques'],
    explanation:
      'Pour développer et compiler en cours/TP, il faut impérativement installer un JDK.',
    takeaway: 'JDK = JRE + outils de développement (javac, jar, javap, javadoc).'
  },

  // --------------------------------------------------------------------------
  // CHAPITRE 2 : COMPILATION, BYTECODE, JVM & EXÉCUTION
  // --------------------------------------------------------------------------
  {
    id: 'ch2-qcm-1',
    type: 'qcm',
    chapter: 'CH2',
    difficulty: 'Piège classique',
    question:
      'Activité 1 du cours (Slide 22) : Vous avez compilé Bonjour.java avec `javac Bonjour.java`. Quelle commande est correcte pour lancer le programme ?',
    options: [
      'java Bonjour.class',
      'java Bonjour.java',
      'java Bonjour',
      'javac Bonjour'
    ],
    correctIndex: 2,
    explanation:
      'Le compilateur `javac` prend un nom de fichier source (`Bonjour.java`), tandis que le lanceur `java` prend un NOM DE CLASSE (`Bonjour`), sans l’extension `.class` ! Écrire `java Bonjour.class` fait chercher une classe `class` dans un package `Bonjour`.',
    takeaway: 'javac Bonjour.java (fichier) -> java Bonjour (nom de classe, SANS .class).'
  },
  {
    id: 'ch2-qcm-2',
    type: 'qcm',
    chapter: 'CH2',
    difficulty: 'Fondamental',
    question:
      'Dans la signature classique du point d’entrée `public static void main(String[] args)`, pourquoi le mot-clé `static` est-il obligatoire ?',
    options: [
      'Pour que la méthode ne retourne aucune valeur à la JVM',
      'Pour que la JVM puisse appeler main directement sur la classe sans avoir besoin de créer (instancier) d’objet au préalable',
      'Pour rendre la méthode visible depuis d’autres packages',
      'Pour interdire la modification du tableau args'
    ],
    correctIndex: 1,
    explanation:
      'Au démarrage du programme, aucune instance (objet) de la classe n’existe encore en mémoire. Le modificateur `static` permet au lanceur `java` d’invoquer `Bonjour.main(...)` directement via la classe.',
    takeaway: 'public = visible par le lanceur | static = appel sans objet | void = aucun retour.'
  },
  {
    id: 'ch2-qcm-3',
    type: 'qcm',
    chapter: 'CH2',
    difficulty: 'Intermédiaire',
    question:
      'On exécute `java Salut Lina` sur le programme du cours (Slide 23). Que contient `args.length` et que vaut `args[0]` ?',
    code: `public class Salut {
    public static void main(String[] args) {
        if (args.length == 0) {
            System.out.println("Quel est votre prénom?");
            return;
        }
        System.out.println("Bonjour " + args[0]);
    }
}`,
    options: [
      'args.length vaut 2 et args[0] vaut "Salut"',
      'args.length vaut 1 et args[0] vaut "Lina"',
      'args.length vaut 2 et args[0] vaut "java"',
      'args.length vaut 0 car les arguments doivent être entre guillemets'
    ],
    correctIndex: 1,
    explanation:
      'Contrairement au langage C (où argv[0] est le nom de l’exécutable), en Java `args` ne contient QUE les arguments passés après le nom de la classe. Ici, `args.length` vaut 1 et `args[0]` vaut `"Lina"`.',
    takeaway: 'En Java, args[0] est le premier argument utilisateur (pas le nom du programme).'
  },
  {
    id: 'ch2-qcm-4',
    type: 'qcm',
    chapter: 'CH2',
    difficulty: 'Intermédiaire',
    question:
      'Quel est le rôle du compilateur JIT (Just-In-Time / HotSpot) au sein de la JVM ?',
    options: [
      'Traduire le fichier .java en fichier .class avant le démarrage de l’application',
      'Repérer les fragments de bytecode fréquemment exécutés et les compiler en code machine natif (mis en cache) pendant l’exécution pour accélérer les performances',
      'Supprimer automatiquement les fichiers .java inutilisés sur le disque dur',
      'Vérifier la syntaxe Javadoc des commentaires'
    ],
    correctIndex: 1,
    explanation:
      'La JVM combine interprétation et compilation JIT (HotSpot) : le Profiler repère les boucles ou méthodes très sollicitées et les compile à la volée en code natif stocké dans le Code Cache.',
    takeaway: 'JIT (HotSpot) = compilation dynamique en code natif des portions chaudes du bytecode.'
  },
  {
    id: 'ch2-qcm-5',
    type: 'qcm',
    chapter: 'CH2',
    difficulty: 'Fondamental',
    question:
      'Quelle affirmation concernant la portabilité de Java est exacte ?',
    options: [
      'Le fichier .java est identique sur tous les OS, mais le fichier .class doit être recompilé spécifiquement sur chaque OS',
      'Le bytecode (.class) est indépendant de la machine cible, mais la JVM elle-même doit être adaptée à l’OS et à l’architecture matérielle',
      'La JVM est exactement le même fichier binaire sous Windows, Linux et macOS',
      'Un fichier .class compilé en Java 21 s’exécute toujours sans problème sur une JVM Java 8'
    ],
    correctIndex: 1,
    explanation:
      'Le bytecode `.class` est universel (« Write Once, Run Anywhere »), mais chaque système d’exploitation (Windows, Linux, macOS) dispose de sa propre implémentation de la JVM qui traduit ce bytecode pour le matériel local.',
    takeaway: 'Bytecode .class = portable | JVM = spécifique à chaque OS / architecture.'
  },
  {
    id: 'ch2-qcm-6',
    type: 'qcm',
    chapter: 'CH2',
    difficulty: 'Intermédiaire',
    question:
      'À quoi sert la commande `javap -c Bonjour` présentée dans le cours (Slides 27 et 35) ?',
    options: [
      'À compresser Bonjour.class dans une archive JAR',
      'À désassembler Bonjour.class pour examiner les instructions du bytecode généré par javac',
      'À compiler Bonjour.java en mode compatibilité C++',
      'À exécuter Bonjour en mode pas-à-pas'
    ],
    correctIndex: 1,
    explanation:
      '`javap` est le désassembleur du JDK. Avec l’option `-c`, il affiche les instructions bytecode lisibles contenues dans le fichier `.class` (ex. `getstatic`, `ldc`, `invokevirtual`).',
    takeaway: 'javap -c NomClasse = inspecter les instructions du bytecode.'
  },
  {
    id: 'ch2-fill-1',
    type: 'code_fill',
    chapter: 'CH2',
    difficulty: 'Fondamental',
    question:
      'Complétez ce programme Java complet (Salut.java) qui vérifie la présence d’un argument en ligne de commande avant de l’afficher.',
    codeTemplate: `public [BLANK_0] Salut {
    public [BLANK_1] [BLANK_2] main(String[] args) {
        if (args.[BLANK_3] == 0) {
            System.out.println("Quel est votre prénom ?");
            return;
        }
        System.out.println("Bonjour " + args[0]);
    }
}`,
    blanks: [
      {
        options: ['class', 'package', 'void', 'import'],
        correctIndex: 0
      },
      {
        options: ['static', 'final', 'private', 'abstract'],
        correctIndex: 0
      },
      {
        options: ['void', 'int', 'String', 'boolean'],
        correctIndex: 0
      },
      {
        options: ['length', 'size()', 'count', 'length()'],
        correctIndex: 0
      }
    ],
    explanation:
      'En Java, un tableau `String[] args` possède une propriété `length` (sans parenthèses, contrairement à `String.length()`). La signature du point d’entrée est `public static void main(String[] args)`.',
    takeaway: 'Tableau Java -> args.length (propriété sans parenthèses).'
  },
  {
    id: 'ch2-fill-2',
    type: 'code_fill',
    chapter: 'CH2',
    difficulty: 'Intermédiaire',
    question:
      'Associez chaque anomalie rencontrée par un développeur au moment exact où elle se produit (Slide 24).',
    codeTemplate: `1. Une accolade fermante '}' manque dans le fichier .java   -> Erreur de [BLANK_0]
2. Message "Classe principale introuvable" au lancement      -> Erreur de [BLANK_1]
3. Accès à args[0] alors qu'aucun argument n'a été passé     -> Erreur de [BLANK_2]
4. Le programme affiche 15 au lieu de 25 sans planter        -> Erreur de [BLANK_3]`,
    blanks: [
      {
        options: ['Compilation', 'Lancement', 'Exécution', 'Résultat métier'],
        correctIndex: 0
      },
      {
        options: ['Lancement', 'Compilation', 'Exécution', 'Résultat métier'],
        correctIndex: 0
      },
      {
        options: ['Exécution', 'Compilation', 'Lancement', 'Résultat métier'],
        correctIndex: 0
      },
      {
        options: ['Résultat métier', 'Compilation', 'Lancement', 'Exécution'],
        correctIndex: 0
      }
    ],
    explanation:
      'Le cours distingue 4 étapes de diagnostic : Compilation (syntaxe/types), Lancement (nom qualifié, package, classpath), Exécution (exceptions runtime comme ArrayIndexOutOfBoundsException), et Résultat métier (logique fausse sans exception).',
    takeaway: '4 étapes de diagnostic : Compilation -> Lancement -> Exécution -> Résultat métier.'
  },
  {
    id: 'ch2-open-1',
    type: 'open_text',
    chapter: 'CH2',
    difficulty: 'Fondamental',
    question:
      'Questions de fin de chapitre (Slide 52) : 1) Quel fichier produit javac ? 2) Pourquoi la JVM doit-elle être adaptée au système d’exploitation ?',
    modelAnswer:
      '1) javac produit un fichier compilé portant l’extension .class contenant du bytecode Java. 2) La JVM doit être adaptée au système d’exploitation et à l’architecture matérielle car c’est elle qui traduit les instructions universelles du bytecode en instructions natives compréhensibles par le processeur et l’OS de la machine hôte.',
    keywords: ['.class', 'bytecode', 'os', 'système', 'matériel'],
    explanation:
      'Le fichier .class contient du bytecode indépendant de la machine, et la JVM joue le rôle d’intermédiaire spécifique à chaque OS.',
    takeaway: 'javac -> .class (bytecode) | JVM -> traduction vers l’OS et le matériel.'
  },
  {
    id: 'ch2-open-2',
    type: 'open_text',
    chapter: 'CH2',
    difficulty: 'Intermédiaire',
    question:
      'Citez les trois grandes responsabilités internes de la JVM (Slide 31) et expliquez brièvement la gestion mémoire.',
    modelAnswer:
      'Les trois responsabilités de la JVM sont : 1) Charger et vérifier les classes (contrôle des contraintes du bytecode), 2) Exécuter le programme (interprétation et compilation JIT des fragments fréquents), et 3) Gérer la mémoire des objets grâce au ramasse-miettes (Garbage Collector) qui libère automatiquement la mémoire des objets qui ne sont plus atteignables.',
    keywords: ['charger', 'vérifier', 'exécuter', 'mémoire', 'ramasse-miettes'],
    explanation:
      'Contrairement au C/C++ où la libération mémoire est manuelle, la JVM intègre un ramasse-miettes (Garbage Collector) automatique.',
    takeaway: 'JVM : 1) Chargement/vérification 2) Exécution/JIT 3) Mémoire (Garbage Collector).'
  },
  {
    id: 'ch2-challenge-1',
    type: 'code_challenge',
    chapter: 'CH2',
    difficulty: 'Pratique',
    question:
      'Écrivez le programme complet du fichier `Bienvenue.java` qui affiche `"Bienvenue en L3 MIAGE !"` si aucun argument n’est passé, ou `"Bienvenue <arg0> !"` si un prénom est passé en premier argument.',
    starterCode: `public class Bienvenue {
    public static void main(String[] args) {
        // Écrivez votre code ici :
        
    }
}`,
    expectedRequirements: [
      { label: 'Déclaration de la classe publique Bienvenue', regex: /public\s+class\s+Bienvenue/ },
      { label: 'Signature exacte public static void main(String[] args)', regex: /public\s+static\s+void\s+main\s*\(\s*String\s*\[\s*\]\s*args\s*\)/ },
      { label: 'Test de longueur du tableau args (args.length)', regex: /args\.length/ },
      { label: 'Accès au premier argument args[0]', regex: /args\[0\]/ },
      { label: 'Affichage console avec System.out.println', regex: /System\.out\.println\s*\(/ }
    ],
    sampleSolution: `public class Bienvenue {
    public static void main(String[] args) {
        if (args.length == 0) {
            System.out.println("Bienvenue en L3 MIAGE !");
            return;
        }
        System.out.println("Bienvenue " + args[0] + " !");
    }
}`,
    simulatedInputArgs: ['Lina'],
    simulatedOutput: 'Bienvenue Lina !',
    explanation:
      'Il faut toujours vérifier `args.length == 0` avant d’accéder à `args[0]` pour éviter une `ArrayIndexOutOfBoundsException` lors d’un lancement sans argument.',
    takeaway: 'Toujours tester args.length avant de lire args[0].'
  },
  {
    id: 'ch2-challenge-2',
    type: 'code_challenge',
    chapter: 'CH2',
    difficulty: 'Pratique',
    question:
      'Écrivez la classe `CalculSomme` (fichier `CalculSomme.java`) qui récupère deux entiers passés en arguments de la ligne de commande (via `Integer.parseInt(args[0])` et `Integer.parseInt(args[1])`), vérifie d’abord que `args.length >= 2`, et affiche leur somme avec `System.out.println`.',
    starterCode: `public class CalculSomme {
    public static void main(String[] args) {
        // Vérifiez args.length >= 2 puis calculez et affichez la somme
        
    }
}`,
    expectedRequirements: [
      { label: 'Classe publique CalculSomme', regex: /public\s+class\s+CalculSomme/ },
      { label: 'Point d’entrée main(String[] args)', regex: /public\s+static\s+void\s+main\s*\(\s*String\s*\[\s*\]\s*args\s*\)/ },
      { label: 'Vérification de args.length', regex: /args\.length/ },
      { label: 'Conversion avec Integer.parseInt', regex: /Integer\.parseInt\s*\(/ },
      { label: 'Affichage via System.out.println', regex: /System\.out\.println\s*\(/ }
    ],
    sampleSolution: `public class CalculSomme {
    public static void main(String[] args) {
        if (args.length < 2) {
            System.out.println("Usage : java CalculSomme <nb1> <nb2>");
            return;
        }
        int a = Integer.parseInt(args[0]);
        int b = Integer.parseInt(args[1]);
        System.out.println(a + b);
    }
}`,
    simulatedInputArgs: ['14', '28'],
    simulatedOutput: '42',
    explanation:
      'Les arguments `args` sont toujours reçus sous forme de `String[]`. Pour effectuer une addition arithmétique, on les convertit en `int` avec `Integer.parseInt(...)`.',
    takeaway: 'String[] args ne contient que des chaînes : conversion explicite requise pour les nombres.'
  },

  // --------------------------------------------------------------------------
  // CHAPITRE 3 : PACKAGES, API STANDARD & BIBLIOTHÈQUES
  // --------------------------------------------------------------------------
  {
    id: 'ch3-qcm-1',
    type: 'qcm',
    chapter: 'CH3',
    difficulty: 'Fondamental',
    question:
      'Parmi les packages standard de Java SE suivants, lequel est importé implicitement dans tous les programmes Java sans avoir besoin d’écrire `import` ?',
    options: [
      'java.util',
      'java.lang',
      'java.time',
      'java.nio.file'
    ],
    correctIndex: 1,
    explanation:
      'Le package `java.lang` (qui contient notamment `String`, `Math`, `System`, `Object`, `Integer`) est automatiquement importé par le compilateur Java. Tous les autres packages (`java.util`, `java.time`, etc.) nécessitent un `import` ou leur nom qualifié.',
    takeaway: 'java.lang = importé implicitement | java.util, java.time, java.nio.file = import explicite.'
  },
  {
    id: 'ch3-qcm-2',
    type: 'qcm',
    chapter: 'CH3',
    difficulty: 'Intermédiaire',
    question:
      'Que va afficher le programme `Calendrier.java` issu du cours (Slide 39) ?',
    code: `import java.time.LocalDate;

public class Calendrier {
    public static void main(String[] args) {
        LocalDate date = LocalDate.of(2026, 10, 6);
        System.out.println(date.plusDays(1));
    }
}`,
    options: [
      '2026-10-06 (car LocalDate est immuable et plusDays n’est pas réaffecté)',
      '2026-10-07',
      '07/10/2026',
      'Erreur de compilation : LocalDate n’a pas de constructeur public'
    ],
    correctIndex: 1,
    explanation:
      '`date.plusDays(1)` renvoie une nouvelle instance de `LocalDate` avancée d’un jour, qui est immédiatement passée à `System.out.println(...)`. L’affichage ISO-8601 par défaut de `LocalDate` est `2026-10-07`.',
    takeaway: 'LocalDate.of(2026, 10, 6).plusDays(1) affiche 2026-10-07.'
  },
  {
    id: 'ch3-qcm-3',
    type: 'qcm',
    chapter: 'CH3',
    difficulty: 'Fondamental',
    question:
      'Un projet contient trois classes dans le même dossier : `AppliVisage.java` (qui contient `main` et utilise `VisageRond` et `Dessin`). Que se passe-t-il si on exécute `javac AppliVisage.java` (Slide 34) ?',
    options: [
      'javac échoue car il faut obligatoirement compiler VisageRond.java et Dessin.java avant',
      'javac compile AppliVisage.java ainsi que les classes dépendantes VisageRond.java et Dessin.java, produisant trois fichiers .class',
      'javac génère un unique fichier AppliVisage.class regroupant tout le code',
      'javac demande quel fichier contient la méthode main'
    ],
    correctIndex: 1,
    explanation:
      'Lorsqu’une classe référence d’autres classes du projet (`VisageRond`, `Dessin`), `javac` résout automatiquement les dépendances et compile les fichiers `.java` correspondants pour produire chaque `.class`.',
    takeaway: '1 classe compilée = 1 fichier .class distinct.'
  },
  {
    id: 'ch3-qcm-4',
    type: 'qcm',
    chapter: 'CH3',
    difficulty: 'Intermédiaire',
    question:
      'Si un fichier source `src/miage/Bonjour.java` commence par l’instruction `package miage;`, quel devient le nom qualifié complet de la classe ?',
    options: [
      'src.miage.Bonjour',
      'miage.Bonjour',
      'Bonjour.miage',
      'miage/Bonjour.class'
    ],
    correctIndex: 1,
    explanation:
      'Le dossier `src` est uniquement le répertoire des sources, il ne fait pas partie du package. Avec `package miage;`, le nom qualifié de la classe est `miage.Bonjour`.',
    takeaway: 'Nom qualifié = nomDuPackage.NomDeLaClasse (ex. miage.Bonjour).'
  },
  {
    id: 'ch3-qcm-5',
    type: 'qcm',
    chapter: 'CH3',
    difficulty: 'Fondamental',
    question:
      'Dans quel package standard trouve-t-on les classes `Path` et `Files` pour manipuler des fichiers et répertoires (Slide 36) ?',
    options: [
      'java.lang',
      'java.util',
      'java.nio.file',
      'java.time'
    ],
    correctIndex: 2,
    explanation:
      'Le tableau des packages standard du cours (slide 36) associe : `java.lang` (String, Math), `java.util` (ArrayList, Arrays), `java.time` (LocalDate) et `java.nio.file` (Path, Files).',
    takeaway: 'java.nio.file -> Path, Files | java.util -> ArrayList, Arrays.'
  },
  {
    id: 'ch3-qcm-6',
    type: 'qcm',
    chapter: 'CH3',
    difficulty: 'Intermédiaire',
    question:
      'Lors de la lecture autonome de la documentation officielle d’une API Java (Slide 51), quel élément de la signature indique immédiatement qu’une méthode s’appelle sur la classe elle-même (ex. `LocalDate.of(...)` ou `Math.abs(...)`) ?',
    options: [
      'Le type de retour void',
      'Le modificateur static',
      'La présence d’une clause throws',
      'Le nom du package java.lang'
    ],
    correctIndex: 1,
    explanation:
      'La présence du mot-clé `static` dans la signature indique une méthode de classe (appelable sans instance existante, comme `LocalDate.of(2026, 10, 6)`), contrairement aux méthodes d’instance (comme `date.plusDays(1)`).',
    takeaway: 'Signature avec static -> appel sur la classe (Classe.methode()) ; sans static -> appel sur un objet.'
  },
  {
    id: 'ch3-fill-1',
    type: 'code_fill',
    chapter: 'CH3',
    difficulty: 'Fondamental',
    question:
      'Complétez le code du fichier `Calendrier.java` (Slide 39) pour importer et manipuler une date avec l’API `java.time`.',
    codeTemplate: `[BLANK_0] java.time.[BLANK_1];

public class Calendrier {
    public static void main(String[] args) {
        LocalDate date = LocalDate.[BLANK_2](2026, 10, 6);
        System.out.println(date.[BLANK_3](1));
    }
}`,
    blanks: [
      {
        options: ['import', 'package', 'include', 'using'],
        correctIndex: 0
      },
      {
        options: ['LocalDate', 'Date', 'Calendar', 'Instant'],
        correctIndex: 0
      },
      {
        options: ['of', 'new', 'create', 'parse'],
        correctIndex: 0
      },
      {
        options: ['plusDays', 'addDays', 'nextDay', 'increment'],
        correctIndex: 0
      }
    ],
    explanation:
      'On importe `java.time.LocalDate`, on instancie la date via la méthode fabrique statique `LocalDate.of(2026, 10, 6)` et on ajoute un jour avec `date.plusDays(1)`.',
    takeaway: 'import java.time.LocalDate; -> LocalDate.of(...) -> date.plusDays(1).'
  },
  {
    id: 'ch3-fill-2',
    type: 'code_fill',
    chapter: 'CH3',
    difficulty: 'Intermédiaire',
    question:
      'Complétez le tableau de correspondance entre les packages standard Java SE et leurs classes représentatives (Slide 36).',
    codeTemplate: `Package [BLANK_0]     -> String, Math (importé implicitement)
Package [BLANK_1]     -> ArrayList, Arrays
Package [BLANK_2]     -> LocalDate
Package [BLANK_3] -> Path, Files`,
    blanks: [
      {
        options: ['java.lang', 'java.core', 'java.system', 'java.base'],
        correctIndex: 0
      },
      {
        options: ['java.util', 'java.collections', 'java.arrays', 'java.tools'],
        correctIndex: 0
      },
      {
        options: ['java.time', 'java.date', 'java.calendar', 'java.clock'],
        correctIndex: 0
      },
      {
        options: ['java.nio.file', 'java.io.path', 'java.disk', 'java.fs'],
        correctIndex: 0
      }
    ],
    explanation:
      'Ces quatre packages constituent le socle quotidien du programmeur Java SE en L3 MIAGE.',
    takeaway: 'Mémorisez ces 4 packages et leurs classes phares pour les quiz de CCI.'
  },
  {
    id: 'ch3-open-1',
    type: 'open_text',
    chapter: 'CH3',
    difficulty: 'Intermédiaire',
    question:
      'Quelles sont les trois étapes recommandées par le cours (Slide 51) pour lire de manière autonome la documentation d’une méthode dans l’API Java ?',
    modelAnswer:
      '1) Identifier le type et la version en cherchant le nom qualifié de la classe dans l’API du projet. 2) Lire la signature de la méthode (paramètres attendus, type de retour et présence éventuelle de static). 3) Lire le contrat de la méthode pour vérifier les préconditions, les effets et les exceptions annoncées.',
    keywords: ['nom qualifié', 'signature', 'paramètres', 'contrat', 'exceptions'],
    explanation:
      'Savoir lire la signature et le contrat d’une API évite les erreurs d’appel et d’exceptions non gérées.',
    takeaway: 'Documentation API : 1) Nom qualifié 2) Signature (static, paramètres, retour) 3) Contrat.'
  },
  {
    id: 'ch3-challenge-1',
    type: 'code_challenge',
    chapter: 'CH3',
    difficulty: 'Pratique',
    question:
      'Écrivez le fichier complet `src/miage/Presentation.java` appartenant au package `miage`, qui utilise `LocalDate` (package `java.time`) pour créer la date `2026-10-06`, lui ajouter 7 jours, et afficher le résultat dans `main`.',
    starterCode: `// 1. Déclarez le package miage
// 2. Importez LocalDate
// 3. Définissez la classe publique Presentation avec main

`,
    expectedRequirements: [
      { label: 'Déclaration package miage;', regex: /package\s+miage\s*;/ },
      { label: 'Import de java.time.LocalDate', regex: /import\s+java\.time\.LocalDate\s*;/ },
      { label: 'Classe publique Presentation', regex: /public\s+class\s+Presentation/ },
      { label: 'Méthode main(String[] args)', regex: /public\s+static\s+void\s+main\s*\(\s*String\s*\[\s*\]\s*args\s*\)/ },
      { label: 'Utilisation de LocalDate.of et plusDays(7)', regex: /LocalDate\.of\s*\([\s\S]*plusDays\s*\(\s*7\s*\)/ },
      { label: 'Affichage avec System.out.println', regex: /System\.out\.println\s*\(/ }
    ],
    sampleSolution: `package miage;

import java.time.LocalDate;

public class Presentation {
    public static void main(String[] args) {
        LocalDate rentree = LocalDate.of(2026, 10, 6);
        System.out.println(rentree.plusDays(7));
    }
}`,
    simulatedInputArgs: [],
    simulatedOutput: '2026-10-13',
    explanation:
      'L’instruction `package miage;` doit impérativement figurer en toute première ligne du fichier (avant les `import`).',
    takeaway: 'Ordre obligatoire dans un fichier .java : 1) package 2) import 3) class.'
  },

  // --------------------------------------------------------------------------
  // CHAPITRE 4 : COMPILATION SÉPARÉE, CLASSPATH & DIAGNOSTIC AVANCÉ
  // --------------------------------------------------------------------------
  {
    id: 'ch4-qcm-1',
    type: 'qcm',
    chapter: 'CH4',
    difficulty: 'Piège classique',
    question:
      'Activité 2 du cours (Slide 46) : Vous avez compilé `src/miage/Bonjour.java` avec `javac -d out src/miage/Bonjour.java`, ce qui a généré `out/miage/Bonjour.class`. Quelle commande exacte faut-il lancer depuis la racine du projet ?',
    options: [
      'java -cp out/miage Bonjour',
      'java -cp out miage.Bonjour',
      'java -cp out miage/Bonjour.class',
      'java out.miage.Bonjour'
    ],
    correctIndex: 1,
    explanation:
      'Le classpath (`-cp`) doit pointer vers la RACINE des packages (`out`), et le lanceur `java` doit recevoir le NOM QUALIFIÉ de la classe (`miage.Bonjour`). La JVM traduit alors `miage.Bonjour` en chemin `miage/Bonjour.class` à l’intérieur de `out`.',
    takeaway: 'Classpath = racine du package (out) + nom qualifié (miage.Bonjour) -> java -cp out miage.Bonjour.'
  },
  {
    id: 'ch4-qcm-2',
    type: 'qcm',
    chapter: 'CH4',
    difficulty: 'Piège classique',
    question:
      'Vous utilisez une archive externe `lib/outils.jar` et vos classes compilées sont dans `out`. Quelle commande d’exécution est correcte sous **Windows** (Slide 44) ?',
    options: [
      'java -cp "out:lib/outils.jar" miage.Bonjour',
      'java -cp "out;lib/outils.jar" miage.Bonjour',
      'java -cp "out,lib/outils.jar" miage.Bonjour',
      'java -cp out -cp lib/outils.jar miage.Bonjour'
    ],
    correctIndex: 1,
    explanation:
      'Le séparateur d’entrées dans le classpath dépend du système d’exploitation : point-virgule `;` sous Windows (`"out;lib/outils.jar"`), et deux-points `:` sous Linux et macOS (`"out:lib/outils.jar"`).',
    takeaway: 'Séparateur classpath : ";" sous Windows | ":" sous Linux / macOS.'
  },
  {
    id: 'ch4-qcm-3',
    type: 'qcm',
    chapter: 'CH4',
    difficulty: 'Intermédiaire',
    question:
      'Au lancement d’une application, la JVM affiche `UnsupportedClassVersionError`. Quelle en est la cause exacte (Slide 45) ?',
    options: [
      'Le nom de la classe passé à java contient une faute de majuscule',
      'Le runtime (JVM) utilisé pour lancer le programme est trop ancien par rapport à la version du bytecode compilé',
      'Une archive JAR externe est absente du classpath',
      'La méthode main n’a pas été déclarée static'
    ],
    correctIndex: 1,
    explanation:
      'Une JVM ancienne (ex. Java 11) refuse d’exécuter du bytecode généré par un compilateur plus récent (ex. Java 21) et lève `UnsupportedClassVersionError`. On peut cibler une version précise avec `javac --release 21`.',
    takeaway: 'UnsupportedClassVersionError = JVM trop ancienne pour la version du .class.'
  },
  {
    id: 'ch4-qcm-4',
    type: 'qcm',
    chapter: 'CH4',
    difficulty: 'Intermédiaire',
    question:
      'Quelle nuance distingue `Could not find or load main class` de `NoClassDefFoundError` (Slide 45) ?',
    options: [
      'Il n’y a aucune différence, ce sont deux synonymes',
      'La première signifie que la classe principale elle-même est introuvable (mauvais nom qualifié ou classpath), tandis que NoClassDefFoundError signifie qu’une classe secondaire nécessaire pendant l’exécution n’a pas pu être chargée ou initialisée',
      'NoClassDefFoundError est une erreur de syntaxe détectée par javac',
      'Could not find or load main class se produit uniquement quand il manque un point-virgule'
    ],
    correctIndex: 1,
    explanation:
      '`Could not find or load main class` survient dès le démarrage si la classe contenant `main` n’est pas trouvée. `NoClassDefFoundError` survient lorsque la JVM tente de charger une dépendance (ex. une classe d’un JAR oublié dans `-cp` au lancement) ou qu’une initialisation statique échoue.',
    takeaway: 'Main class introuvable = point d’entrée absent | NoClassDefFoundError = dépendance absente au runtime.'
  },
  {
    id: 'ch4-qcm-5',
    type: 'qcm',
    chapter: 'CH4',
    difficulty: 'Fondamental',
    question:
      'Que fait l’option `-d out` dans la commande `javac -d out src/miage/Bonjour.java` (Slide 41) ?',
    options: [
      'Elle supprime le dossier out avant de compiler',
      'Elle place les fichiers .class générés dans le répertoire out en recréant automatiquement l’arborescence des packages (out/miage/Bonjour.class)',
      'Elle exécute le programme en mode débogage',
      'Elle crée directement une archive out.jar'
    ],
    correctIndex: 1,
    explanation:
      'L’option `-d` (destination) indique à `javac` où écrire le bytecode. Elle crée automatiquement les sous-dossiers correspondant à la déclaration `package` (`out/miage/Bonjour.class`).',
    takeaway: 'javac -d out ... crée automatiquement out/<package>/Classe.class.'
  },
  {
    id: 'ch4-qcm-6',
    type: 'qcm',
    chapter: 'CH4',
    difficulty: 'Fondamental',
    question:
      'Dans la commande `java -cp . Bonjour` (Slide 21), que représente le point `.` ?',
    options: [
      'Le package par défaut',
      'Le répertoire courant indiqué explicitement dans le classpath',
      'Tous les fichiers .jar du disque dur',
      'La racine du système de fichiers (C:\\ ou /)'
    ],
    correctIndex: 1,
    explanation:
      'En ligne de commande, `.` désigne le répertoire courant. `java -cp . Bonjour` indique explicitement à la JVM de chercher `Bonjour.class` dans le dossier actuel.',
    takeaway: '-cp . = inclure le répertoire courant dans le classpath.'
  },
  {
    id: 'ch4-fill-1',
    type: 'code_fill',
    chapter: 'CH4',
    difficulty: 'Intermédiaire',
    question:
      'Complétez les commandes de compilation et d’exécution pour un projet utilisant une bibliothèque externe `lib/outils.jar` sous **Linux / macOS** (Slide 44).',
    codeTemplate: `# 1. Compilation vers le dossier out avec la bibliothèque lib/outils.jar :
javac [BLANK_0] "lib/outils.jar" [BLANK_1] out src/miage/Bonjour.java

# 2. Exécution sous Linux / macOS :
java -cp "out[BLANK_2]lib/outils.jar" [BLANK_3]`,
    blanks: [
      {
        options: ['-cp', '-d', '-jar', '-release'],
        correctIndex: 0
      },
      {
        options: ['-d', '-cp', '-o', '-out'],
        correctIndex: 0
      },
      {
        options: [':', ';', ',', '/'],
        correctIndex: 0
      },
      {
        options: ['miage.Bonjour', 'out.miage.Bonjour', 'Bonjour', 'src/miage/Bonjour'],
        correctIndex: 0
      }
    ],
    explanation:
      'À la compilation, `-cp "lib/outils.jar"` permet de résoudre les types de la bibliothèque et `-d out` place le résultat dans `out`. À l’exécution sous Linux/macOS, on sépare `out` et `lib/outils.jar` par `:` et on passe le nom qualifié `miage.Bonjour`.',
    takeaway: 'Linux/macOS : -cp "out:lib/outils.jar" | Windows : -cp "out;lib/outils.jar".'
  },
  {
    id: 'ch4-fill-2',
    type: 'code_fill',
    chapter: 'CH4',
    difficulty: 'Fondamental',
    question:
      'Complétez la chaîne de compilation séparée pour le fichier `src/miage/Bonjour.java` contenant `package miage;`.',
    codeTemplate: `# Étape 1 : Compiler vers le dossier dédié out
[BLANK_0] -d out src/miage/Bonjour.java

# Fichier généré automatiquement sur le disque :
[BLANK_1]

# Étape 2 : Lancer l'application depuis la racine du projet
java [BLANK_2] out [BLANK_3]`,
    blanks: [
      {
        options: ['javac', 'java', 'javap', 'jar'],
        correctIndex: 0
      },
      {
        options: ['out/miage/Bonjour.class', 'out/Bonjour.class', 'src/miage/Bonjour.class', 'miage.Bonjour.class'],
        correctIndex: 0
      },
      {
        options: ['-cp', '-d', '-release', '-version'],
        correctIndex: 0
      },
      {
        options: ['miage.Bonjour', 'out/miage/Bonjour', 'Bonjour.class', 'src.miage.Bonjour'],
        correctIndex: 0
      }
    ],
    explanation:
      'Cette séquence (slides 40–41) est fondamentale : `javac -d out src/miage/Bonjour.java` crée `out/miage/Bonjour.class`, qui s’exécute ensuite via `java -cp out miage.Bonjour`.',
    takeaway: 'Toujours séparer les sources (src/) des fichiers compilés (out/).'
  },
  {
    id: 'ch4-open-1',
    type: 'open_text',
    chapter: 'CH4',
    difficulty: 'Fondamental',
    question:
      'Question de fin de chapitre (Slide 52 & 54) : Quelle est la différence entre la variable d’environnement `PATH` et le `classpath` (`-cp`) ?',
    modelAnswer:
      'PATH est une variable du système d’exploitation qui indique au terminal où trouver les programmes exécutables (comme javac et java). Le classpath (-cp) est un paramètre spécifique à Java qui indique au compilateur et à la JVM les répertoires racines et les archives JAR où chercher les classes Java (.class) nécessaires au programme.',
    keywords: ['système', 'exécutables', 'javac', 'classes', '.class'],
    explanation:
      'Si `javac` n’est pas reconnu comme commande, c’est un problème de `PATH`. Si `Could not find or load main class` s’affiche, c’est un problème de `classpath`.',
    takeaway: 'PATH = exécutables système (javac, java) | classpath = classes Java (.class, .jar).'
  },
  {
    id: 'ch4-open-2',
    type: 'open_text',
    chapter: 'CH4',
    difficulty: 'Intermédiaire',
    question:
      'Pourquoi la commande `java -cp out/miage Bonjour` échoue-t-elle alors que le fichier `out/miage/Bonjour.class` existe bien sur le disque ?',
    modelAnswer:
      'Parce que la classe Bonjour déclare `package miage;`. Son nom qualifié est donc `miage.Bonjour`, et la JVM cherche le chemin relatif `miage/Bonjour.class` à partir de la racine indiquée dans le classpath. En mettant `out/miage` comme racine, elle cherche `out/miage/miage/Bonjour.class` qui n’existe pas. Il faut indiquer `-cp out miage.Bonjour`.',
    keywords: ['package', 'racine', 'nom qualifié', 'miage.Bonjour', 'out'],
    explanation:
      'Le classpath doit toujours pointer vers le répertoire parent du package de premier niveau.',
    takeaway: 'Ne jamais inclure le nom du package dans le chemin du -cp !'
  },
  {
    id: 'ch4-challenge-1',
    type: 'code_challenge',
    chapter: 'CH4',
    difficulty: 'Pratique',
    question:
      'Écrivez les DEUX commandes terminal exactes (sur deux lignes) pour : 1) Compiler le fichier `src/fr/upsaclay/App.java` vers le dossier `bin` en utilisant la bibliothèque `lib/json.jar`. 2) Exécuter la classe `fr.upsaclay.App` sous **Windows**.',
    starterCode: `# Ligne 1 : commande javac
# Ligne 2 : commande java
`,
    expectedRequirements: [
      { label: 'Commande javac avec -cp "lib/json.jar"', regex: /javac[\s\S]*-cp\s+["']?lib\/json\.jar["']?/ },
      { label: 'Option de sortie -d bin', regex: /-d\s+bin/ },
      { label: 'Fichier source src/fr/upsaclay/App.java', regex: /src\/fr\/upsaclay\/App\.java/ },
      { label: 'Commande java avec séparateur Windows ";" dans -cp', regex: /java[\s\S]*-cp\s+["']?bin;lib\/json\.jar["']?/ },
      { label: 'Nom qualifié fr.upsaclay.App au lancement', regex: /fr\.upsaclay\.App\s*$/m }
    ],
    sampleSolution: `javac -cp "lib/json.jar" -d bin src/fr/upsaclay/App.java
java -cp "bin;lib/json.jar" fr.upsaclay.App`,
    simulatedInputArgs: [],
    simulatedOutput: '[Compilation OK -> bin/fr/upsaclay/App.class]\n[Exécution JVM OK : fr.upsaclay.App lancée avec lib/json.jar]',
    explanation:
      'Sur Windows, le séparateur entre `bin` et `lib/json.jar` dans `-cp` est le point-virgule `;`. Le nom qualifié est `fr.upsaclay.App`.',
    takeaway: 'Windows : java -cp "bin;lib/json.jar" fr.upsaclay.App'
  },
  {
    id: 'ch4-challenge-2',
    type: 'code_challenge',
    chapter: 'CH4',
    difficulty: 'Pratique',
    question:
      'Écrivez un programme Java complet dans `src/miage/Diagnostic.java` (package `miage`) qui importe `java.nio.file.Path`, affiche le chemin absolu du répertoire courant via `Path.of("").toAbsolutePath()`, et affiche le nombre d’arguments reçus.',
    starterCode: `package miage;

// Importez java.nio.file.Path et complétez la classe Diagnostic
`,
    expectedRequirements: [
      { label: 'Déclaration package miage;', regex: /package\s+miage\s*;/ },
      { label: 'Import de java.nio.file.Path', regex: /import\s+java\.nio\.file\.Path\s*;/ },
      { label: 'Classe publique Diagnostic', regex: /public\s+class\s+Diagnostic/ },
      { label: 'Signature public static void main(String[] args)', regex: /public\s+static\s+void\s+main\s*\(\s*String\s*\[\s*\]\s*args\s*\)/ },
      { label: 'Utilisation de Path.of(...)', regex: /Path\.of\s*\(/ },
      { label: 'Affichage via System.out.println', regex: /System\.out\.println\s*\(/ }
    ],
    sampleSolution: `package miage;

import java.nio.file.Path;

public class Diagnostic {
    public static void main(String[] args) {
        Path courant = Path.of("").toAbsolutePath();
        System.out.println("Répertoire : " + courant);
        System.out.println("Nb arguments : " + args.length);
    }
}`,
    simulatedInputArgs: ['test'],
    simulatedOutput: 'Répertoire : /home/etudiant/projet-miage\nNb arguments : 1',
    explanation:
      'L’API `java.nio.file.Path` (introduite dans le tableau des packages standard slide 36) permet de manipuler proprement les chemins de fichiers.',
    takeaway: 'Compiler avec : javac -d out src/miage/Diagnostic.java | Lancer avec : java -cp out miage.Diagnostic'
  }
];

// ============================================================================
// MOTEUR DE GÉNÉRATION PROCÉDURALE D'UN NOUVEAU CYCLE COMPLET DE 50 EXERCICES
// Se déclenche automatiquement lorsque l'étudiant atteint 100 % (50/50)
// ============================================================================
function generateNewJavaCycle(cycleNumber) {
  const examWeights = [
    { exam: '0,60', cci: '0,40', pExam: 60, pCci: 40 },
    { exam: '0,65', cci: '0,35', pExam: 65, pCci: 35 },
    { exam: '0,55', cci: '0,45', pExam: 55, pCci: 45 }
  ];
  const w = examWeights[(cycleNumber - 2) % examWeights.length];

  const classes = [
    { cls: 'GestionCompte', pkg: 'banque.modele', jar: 'lib/banque-api.jar', outDir: 'out', arg1: 'Alice', arg2: '250' },
    { cls: 'ReservationSalle', pkg: 'univ.planning', jar: 'lib/calendrier.jar', outDir: 'build', arg1: 'AmphiA', arg2: '45' },
    { cls: 'CommandeClient', pkg: 'commerce.metier', jar: 'lib/facturation.jar', outDir: 'classes', arg1: 'CMD99', arg2: '120' }
  ];
  const c = classes[(cycleNumber - 2) % classes.length];

  const dates = [
    { y: 2026, m: 11, d: 14, add: 1, res: '2026-11-15' },
    { y: 2027, m: 3, d: 20, add: 5, res: '2027-03-25' },
    { y: 2026, m: 9, d: 28, add: 2, res: '2026-09-30' }
  ];
  const dt = dates[(cycleNumber - 2) % dates.length];

  const javaReleases = [17, 21, 25];
  const rel = javaReleases[(cycleNumber - 2) % javaReleases.length];

  const generated = [
    // --- CH1 ---
    {
      id: `c${cycleNumber}-ch1-qcm-1`,
      type: 'qcm',
      chapter: 'CH1',
      difficulty: 'Fondamental',
      question: `[Cycle #${cycleNumber}] Si un module applique la pondération ${w.pExam} % Examen et ${w.pCci} % CCI, et qu'un étudiant obtient 14/20 à l'examen et 16/20 en CCI, quelle formule s'applique ?`,
      options: [
        `${w.exam} × 14 + ${w.cci} × 16 = ${(parseFloat(w.exam.replace(',', '.')) * 14 + parseFloat(w.cci.replace(',', '.')) * 16).toFixed(2)}`,
        `${w.cci} × 14 + ${w.exam} × 16`,
        `(14 + 16) / 2 = 15,00`,
        `Uniquement la note d'examen si elle est supérieure à 10`
      ],
      correctIndex: 0,
      explanation: `Dans le cours L3 MIAGE, la note finale est une moyenne pondérée : coefficient examen × note examen + coefficient CCI × note CCI (soit 0,60 × Examen + 0,40 × CCI dans le barème officiel).`,
      takeaway: 'Barème officiel du cours : 0,60 × Examen + 0,40 × CCI.'
    },
    {
      id: `c${cycleNumber}-ch1-qcm-2`,
      type: 'qcm',
      chapter: 'CH1',
      difficulty: 'Fondamental',
      question: `[Cycle #${cycleNumber}] Parmi ces outils du JDK, lequel permet de regrouper plusieurs fichiers .class et ressources dans une archive distribuable ?`,
      options: ['javap', 'jar', 'javadoc', 'jdb'],
      correctIndex: 1,
      explanation: 'L’outil `jar` (Java Archive) regroupe les classes compilées `.class` et ressources dans une archive `.jar` utilisable dans le classpath.',
      takeaway: 'jar = regrouper classes et ressources | javadoc = générer la documentation HTML.'
    },
    {
      id: `c${cycleNumber}-ch1-qcm-3`,
      type: 'qcm',
      chapter: 'CH1',
      difficulty: 'Piège classique',
      question: `[Cycle #${cycleNumber}] Vous écrivez \`int x = "Bonjour";\` dans \`${c.cls}.java\`. À quel moment cette erreur est-elle détectée ?`,
      options: [
        'Uniquement lors de l’exécution par la JVM',
        'Dès la compilation par javac grâce au typage statique de Java',
        'Uniquement lors de l’appel de javadoc',
        'Jamais, Java convertit automatiquement String en int'
      ],
      correctIndex: 1,
      explanation: 'Java est un langage à typage statique : `javac` vérifie la compatibilité des types avant de produire le fichier `.class`.',
      takeaway: 'Typage statique = contrôle des types à la compilation.'
    },
    {
      id: `c${cycleNumber}-ch1-qcm-4`,
      type: 'qcm',
      chapter: 'CH1',
      difficulty: 'Fondamental',
      question: `[Cycle #${cycleNumber}] Qui est le créateur historique du langage Java (chez Sun Microsystems en 1995, initialement nommé Oak) ?`,
      options: ['James Gosling', 'Linus Torvalds', 'Bjarne Stroustrup', 'Guido van Rossum'],
      correctIndex: 0,
      explanation: 'James Gosling est le créateur de Java chez Sun Microsystems (slide 6 et frise chronologique slide 50).',
      takeaway: 'James Gosling -> Java (1995, Oak).'
    },
    {
      id: `c${cycleNumber}-ch1-qcm-5`,
      type: 'qcm',
      chapter: 'CH1',
      difficulty: 'Intermédiaire',
      question: `[Cycle #${cycleNumber}] Quelle édition de Java cible spécifiquement les applications d’entreprise et serveurs web ?`,
      options: ['Java SE', 'Java EE / Jakarta EE', 'Java ME', 'JavaFX'],
      correctIndex: 1,
      explanation: 'Java EE (devenu Jakarta EE) fournit les API et spécifications pour les applications d’entreprise.',
      takeaway: 'Java SE = Standard | Jakarta EE = Entreprise | Java ME = Embarqué.'
    },
    {
      id: `c${cycleNumber}-ch1-qcm-6`,
      type: 'qcm',
      chapter: 'CH1',
      difficulty: 'Intermédiaire',
      question: `[Cycle #${cycleNumber}] Lequel de ces éléments ne fait PAS partie d’un simple environnement d’exécution (JRE historique), mais nécessite un JDK complet ?`,
      options: [
        'La machine virtuelle Java (JVM)',
        'Les bibliothèques standard (java.lang, java.util)',
        'Le compilateur javac et le désassembleur javap',
        'Le ramasse-miettes (Garbage Collector)'
      ],
      correctIndex: 2,
      explanation: '`javac` et `javap` sont des outils de développement fournis uniquement par le JDK.',
      takeaway: 'Pas de javac sans JDK.'
    },
    {
      id: `c${cycleNumber}-ch1-fill-1`,
      type: 'code_fill',
      chapter: 'CH1',
      difficulty: 'Fondamental',
      question: `[Cycle #${cycleNumber}] Associez chaque outil du JDK (Slide 35) à sa responsabilité exacte.`,
      codeTemplate: `javac   -> [BLANK_0]
java    -> [BLANK_1]
javap   -> [BLANK_2]
javadoc -> [BLANK_3]`,
      blanks: [
        { options: ['Compiler les sources .java en .class', 'Lancer le main', 'Désassembler le bytecode', 'Créer un JAR'], correctIndex: 0 },
        { options: ['Lancer une application via la JVM', 'Compiler les sources', 'Générer la doc API', 'Vérifier la syntaxe'], correctIndex: 0 },
        { options: ['Examiner une classe compilée (.class)', 'Archiver des ressources', 'Compiler en code C', 'Télécharger des JAR'], correctIndex: 0 },
        { options: ['Produire la documentation des API', 'Exécuter le JIT', 'Nettoyer la mémoire', 'Lancer un serveur'], correctIndex: 0 }
      ],
      explanation: 'Les 5 commandes principales du JDK vues en cours sont javac, java, jar, javap et javadoc.',
      takeaway: 'Maîtrisez le rôle exact de chacun des 5 outils du JDK.'
    },
    {
      id: `c${cycleNumber}-ch1-fill-2`,
      type: 'code_fill',
      chapter: 'CH1',
      difficulty: 'Intermédiaire',
      question: `[Cycle #${cycleNumber}] Complétez les caractéristiques du typage et de la plateforme Java (Slides 8–9).`,
      codeTemplate: `1. Le typage [BLANK_0] détecte les erreurs de types avant l'exécution.
2. Le fichier [BLANK_1] contient le code source lisible par l'humain.
3. Le fichier [BLANK_2] contient le bytecode destiné à la JVM.
4. L'implémentation de la [BLANK_3] dépend de l'OS et du matériel.`,
      blanks: [
        { options: ['statique', 'dynamique', 'faible', 'implicite'], correctIndex: 0 },
        { options: ['.java', '.class', '.jar', '.exe'], correctIndex: 0 },
        { options: ['.class', '.java', '.odp', '.txt'], correctIndex: 0 },
        { options: ['JVM', 'API String', 'syntaxe if', 'norme ISO'], correctIndex: 0 }
      ],
      explanation: 'Le source `.java` est compilé en `.class` (bytecode), exécuté par la JVM propre à chaque système.',
      takeaway: '.java (source) -> .class (bytecode) -> JVM (OS).'
    },
    {
      id: `c${cycleNumber}-ch1-open-1`,
      type: 'open_text',
      chapter: 'CH1',
      difficulty: 'Fondamental',
      question: `[Cycle #${cycleNumber}] Expliquez pourquoi le mot « Java » est polysémique et citez les 4 notions qu’il recouvre dans le cours.`,
      modelAnswer:
        'Le mot Java désigne quatre éléments liés : 1) Le langage de programmation (règles syntaxiques comme class, if, new), 2) L’API standard (bibliothèques de classes et contrats comme String, Arrays), 3) Les outils du JDK (javac, java, jar, javap, javadoc) et 4) La JVM qui exécute le bytecode sur le système.',
      keywords: ['langage', 'api', 'jdk', 'jvm', 'bytecode'],
      explanation: 'Cette distinction est posée dès la slide 7 du cours.',
      takeaway: 'Java = Langage + API + Outils du JDK + JVM.'
    },
    {
      id: `c${cycleNumber}-ch1-open-2`,
      type: 'open_text',
      chapter: 'CH1',
      difficulty: 'Intermédiaire',
      question: `[Cycle #${cycleNumber}] À quoi sert l’option \`javac --release ${rel}\` présentée à la slide 26 ?`,
      modelAnswer:
        `L’option javac --release ${rel} demande au compilateur de vérifier que le code source et les API utilisées sont compatibles avec Java ${rel}, et de générer un bytecode compatible avec une JVM de version ${rel} ou supérieure (évitant ainsi une UnsupportedClassVersionError sur la machine cible).`,
      keywords: ['compatibilité', 'version', 'bytecode', 'jvm', 'api'],
      explanation: 'Compiler avec --release garantit que le .class pourra tourner sur la version cible de JVM.',
      takeaway: `javac --release ${rel} assure la compatibilité source + API + bytecode.`
    },

    // --- CH2 ---
    {
      id: `c${cycleNumber}-ch2-qcm-1`,
      type: 'qcm',
      chapter: 'CH2',
      difficulty: 'Piège classique',
      question: `[Cycle #${cycleNumber}] Vous venez de compiler \`${c.cls}.java\`. Quelle commande lance correctement le programme ?`,
      options: [
        `java ${c.cls}`,
        `java ${c.cls}.class`,
        `java ${c.cls}.java`,
        `javac ${c.cls}`
      ],
      correctIndex: 0,
      explanation: `On passe toujours le nom de la classe (\`${c.cls}\`) à \`java\`, jamais le nom de fichier avec extension.`,
      takeaway: `java ${c.cls} (sans .class).`
    },
    {
      id: `c${cycleNumber}-ch2-qcm-2`,
      type: 'qcm',
      chapter: 'CH2',
      difficulty: 'Intermédiaire',
      question: `[Cycle #${cycleNumber}] On lance \`java ${c.cls} ${c.arg1} ${c.arg2}\`. Que vaut \`args[1]\` ?`,
      options: [
        `"${c.cls}"`,
        `"${c.arg1}"`,
        `"${c.arg2}"`,
        'Une exception ArrayIndexOutOfBoundsException est levée'
      ],
      correctIndex: 2,
      explanation: `\`args[0]\` vaut \`"${c.arg1}"\` et \`args[1]\` vaut \`"${c.arg2}"\`. La taille \`args.length\` est égale à 2.`,
      takeaway: 'args est indexé à partir de 0 sur les arguments suivant le nom de la classe.'
    },
    {
      id: `c${cycleNumber}-ch2-qcm-3`,
      type: 'qcm',
      chapter: 'CH2',
      difficulty: 'Fondamental',
      question: `[Cycle #${cycleNumber}] Que se passe-t-il si vous déclarez \`private static void main(String[] args)\` au lieu de \`public\` ?`,
      options: [
        'Le programme s’exécute normalement',
        'La compilation réussit, mais le lanceur java échoue car la méthode main n’est pas accessible (public)',
        'La JVM lance automatiquement une autre méthode',
        'Le mot-clé private est interdit sur une méthode static'
      ],
      correctIndex: 1,
      explanation: 'Syntaxiquement, une méthode `private static void main` est valide pour `javac`, mais le lanceur `java` exige qu’elle soit `public` pour pouvoir l’invoquer.',
      takeaway: 'main doit être public, static et void.'
    },
    {
      id: `c${cycleNumber}-ch2-qcm-4`,
      type: 'qcm',
      chapter: 'CH2',
      difficulty: 'Intermédiaire',
      question: `[Cycle #${cycleNumber}] Parmi les langages suivants (Slide 32), lequel est conçu pour compiler vers du bytecode exécutable par la JVM ?`,
      options: ['Kotlin et Scala', 'Uniquement le langage Java', 'C pur sans émulation', 'Assembleur x86'],
      correctIndex: 0,
      explanation: 'La JVM est une plateforme polyglotte : Kotlin, Scala, Clojure, Groovy, JRuby ou Jython génèrent du bytecode JVM.',
      takeaway: 'Plusieurs langages ciblent le bytecode de la JVM.'
    },
    {
      id: `c${cycleNumber}-ch2-qcm-5`,
      type: 'qcm',
      chapter: 'CH2',
      difficulty: 'Fondamental',
      question: `[Cycle #${cycleNumber}] Comment la JVM gère-t-elle les objets qui ne sont plus référencés par le programme (Slide 31) ?`,
      options: [
        'Le développeur doit appeler free() manuellement',
        'Le ramasse-miettes (Garbage Collector) de la JVM récupère automatiquement leur mémoire',
        'Ils restent en mémoire jusqu’au redémarrage de l’ordinateur',
        'javac insère des instructions delete dans le fichier .java'
      ],
      correctIndex: 1,
      explanation: 'La gestion automatique de la mémoire via le Garbage Collector est l’une des trois missions majeures de la JVM.',
      takeaway: 'Garbage Collector = libération automatique des objets non atteignables.'
    },
    {
      id: `c${cycleNumber}-ch2-qcm-6`,
      type: 'qcm',
      chapter: 'CH2',
      difficulty: 'Piège classique',
      question: `[Cycle #${cycleNumber}] Un programme compile sans erreur, démarre, puis affiche \`ArrayIndexOutOfBoundsException: Index 0 out of bounds for length 0\`. Quelle est la cause ?`,
      options: [
        'Le programme a lu args[0] alors qu’il a été lancé sans argument en ligne de commande',
        'Le fichier .class est corrompu',
        'Le classpath est mal configuré',
        'La version du JDK est incompatible'
      ],
      correctIndex: 0,
      explanation: 'Sans argument passé à `java MaClasse`, `args` est un tableau de taille 0 (`args.length == 0`). Accéder à `args[0]` déclenche une exception à l’exécution.',
      takeaway: 'Erreur à l’exécution : accès hors bornes sur args[0].'
    },
    {
      id: `c${cycleNumber}-ch2-fill-1`,
      type: 'code_fill',
      chapter: 'CH2',
      difficulty: 'Fondamental',
      question: `[Cycle #${cycleNumber}] Complétez le fonctionnement du compilateur JIT HotSpot dans la JVM (Slide 29).`,
      codeTemplate: `1. Le [BLANK_0] observe l'exécution et repère les fragments fréquents.
2. L'[BLANK_1] compile ces fragments chauds pendant l'exécution.
3. Le résultat est stocké sous forme de [BLANK_2] dans le [BLANK_3].`,
      blanks: [
        { options: ['Profiler', 'Javadoc', 'Package', 'Scanner'], correctIndex: 0 },
        { options: ['Optimiser (JIT)', 'Désassembleur javap', 'Système de fichiers', 'Éditeur'], correctIndex: 0 },
        { options: ['Native Code', 'Fichier .java', 'Archive .zip', 'Commentaire'], correctIndex: 0 },
        { options: ['Code Cache', 'Répertoire src/', 'Variable PATH', 'Fichier pom.xml'], correctIndex: 0 }
      ],
      explanation: 'Le schéma HotSpot (slide 29) montre la boucle Runtime -> Profiler -> Optimiser -> Native Code (Code Cache).',
      takeaway: 'HotSpot JIT : Profiler -> Optimiser -> Native Code (Code Cache).'
    },
    {
      id: `c${cycleNumber}-ch2-fill-2`,
      type: 'code_fill',
      chapter: 'CH2',
      difficulty: 'Intermédiaire',
      question: `[Cycle #${cycleNumber}] Complétez les commandes de vérification de l’environnement de développement (Slide 21).`,
      codeTemplate: `# Vérifier la version du lanceur JVM :
[BLANK_0] -version

# Vérifier la version du compilateur JDK :
[BLANK_1] -version

# Désassembler la classe ${c.cls} :
[BLANK_2] -c ${c.cls}`,
      blanks: [
        { options: ['java', 'javac', 'jar', 'jvm'], correctIndex: 0 },
        { options: ['javac', 'java', 'javadoc', 'jdk'], correctIndex: 0 },
        { options: ['javap', 'javac', 'java', 'jar'], correctIndex: 0 }
      ],
      explanation: '`java -version` et `javac -version` permettent de s’assurer que le runtime et le compilateur utilisent des versions compatibles.',
      takeaway: 'Toujours vérifier java -version et javac -version en cas de doute.'
    },
    {
      id: `c${cycleNumber}-ch2-open-1`,
      type: 'open_text',
      chapter: 'CH2',
      difficulty: 'Fondamental',
      question: `[Cycle #${cycleNumber}] Expliquez le rôle de chacun des 4 éléments de la signature \`public static void main(String[] args)\`.`,
      modelAnswer:
        'public : rend la méthode accessible au lanceur externe de la JVM. static : permet d’appeler la méthode sans créer d’instance de la classe. void : indique que la méthode ne retourne aucune valeur. String[] args : tableau contenant les arguments passés en ligne de commande lors du lancement.',
      keywords: ['public', 'static', 'instance', 'void', 'args'],
      explanation: 'Cette signature exacte est le point d’entrée standard d’une application Java SE.',
      takeaway: '4 éléments clés : visibilité (public), appel de classe (static), retour (void), paramètres (String[] args).'
    },
    {
      id: `c${cycleNumber}-ch2-open-2`,
      type: 'open_text',
      chapter: 'CH2',
      difficulty: 'Intermédiaire',
      question: `[Cycle #${cycleNumber}] Comment la JVM concilie-t-elle la portabilité du bytecode et de bonnes performances d’exécution ?`,
      modelAnswer:
        'La JVM charge le bytecode portable (.class), commence par l’interpréter puis utilise un compilateur JIT (Just-In-Time, comme HotSpot) qui détecte les portions de code fréquemment exécutées (via un profiler) et les compile à la volée en code machine natif stocké dans le Code Cache.',
      keywords: ['bytecode', 'interprétation', 'jit', 'natif', 'cache'],
      explanation: 'Grâce au JIT, Java atteint des performances proches des langages compilés nativement tout en gardant la portabilité du bytecode.',
      takeaway: 'Interprétation + Compilation JIT (HotSpot) = portabilité + performance.'
    },
    {
      id: `c${cycleNumber}-ch2-challenge-1`,
      type: 'code_challenge',
      chapter: 'CH2',
      difficulty: 'Pratique',
      question: `[Cycle #${cycleNumber}] Écrivez la classe complète \`${c.cls}\` (fichier \`${c.cls}.java\`) qui affiche \`"Aucun paramètre"\` si \`args.length == 0\`, et sinon affiche \`"Paramètre reçu : " + args[0]\`.`,
      starterCode: `public class ${c.cls} {
    public static void main(String[] args) {
        // Complétez ici
    }
}`,
      expectedRequirements: [
        { label: `Déclaration public class ${c.cls}`, regex: new RegExp(`public\\s+class\\s+${c.cls}`) },
        { label: 'Signature public static void main(String[] args)', regex: /public\s+static\s+void\s+main\s*\(\s*String\s*\[\s*\]\s*args\s*\)/ },
        { label: 'Vérification args.length', regex: /args\.length/ },
        { label: 'Lecture de args[0]', regex: /args\[0\]/ },
        { label: 'Affichage System.out.println', regex: /System\.out\.println\s*\(/ }
      ],
      sampleSolution: `public class ${c.cls} {
    public static void main(String[] args) {
        if (args.length == 0) {
            System.out.println("Aucun paramètre");
            return;
        }
        System.out.println("Paramètre reçu : " + args[0]);
    }
}`,
      simulatedInputArgs: [c.arg1],
      simulatedOutput: `Paramètre reçu : ${c.arg1}`,
      explanation: 'La garde `if (args.length == 0)` sécurise l’accès à `args[0]`.',
      takeaway: 'Structure défensive standard pour tout programme utilisant args.'
    },
    {
      id: `c${cycleNumber}-ch2-challenge-2`,
      type: 'code_challenge',
      chapter: 'CH2',
      difficulty: 'Pratique',
      question: `[Cycle #${cycleNumber}] Écrivez la classe \`EchoArgs\` qui parcourt tout le tableau \`args\` avec une boucle \`for\` et affiche chaque argument sur une ligne avec \`System.out.println\`.`,
      starterCode: `public class EchoArgs {
    public static void main(String[] args) {
        // Parcourez args et affichez chaque élément
    }
}`,
      expectedRequirements: [
        { label: 'Déclaration public class EchoArgs', regex: /public\s+class\s+EchoArgs/ },
        { label: 'Méthode main(String[] args)', regex: /public\s+static\s+void\s+main\s*\(\s*String\s*\[\s*\]\s*args\s*\)/ },
        { label: 'Boucle for sur args', regex: /for\s*\([\s\S]*args/ },
        { label: 'Affichage via System.out.println', regex: /System\.out\.println\s*\(/ }
      ],
      sampleSolution: `public class EchoArgs {
    public static void main(String[] args) {
        for (String arg : args) {
            System.out.println(arg);
        }
    }
}`,
      simulatedInputArgs: [c.arg1, c.arg2],
      simulatedOutput: `${c.arg1}\n${c.arg2}`,
      explanation: 'La boucle for-each `for (String arg : args)` fonctionne même si `args.length == 0` (0 itération, aucune exception).',
      takeaway: 'La boucle for-each sur args est sûre même avec 0 argument.'
    },

    // --- CH3 ---
    {
      id: `c${cycleNumber}-ch3-qcm-1`,
      type: 'qcm',
      chapter: 'CH3',
      difficulty: 'Intermédiaire',
      question: `[Cycle #${cycleNumber}] Quel résultat affiche \`System.out.println(LocalDate.of(${dt.y}, ${dt.m}, ${dt.d}).plusDays(${dt.add}));\` ?`,
      options: [
        `${dt.res}`,
        `${dt.y}-${String(dt.m).padStart(2, '0')}-${String(dt.d).padStart(2, '0')}`,
        `${dt.d + dt.add}/${dt.m}/${dt.y}`,
        'Erreur de compilation'
      ],
      correctIndex: 0,
      explanation: `\`LocalDate.of(${dt.y}, ${dt.m}, ${dt.d}).plusDays(${dt.add})\` renvoie la date \`${dt.res}\` au format ISO.`,
      takeaway: 'LocalDate utilise le format AAAA-MM-JJ.'
    },
    {
      id: `c${cycleNumber}-ch3-qcm-2`,
      type: 'qcm',
      chapter: 'CH3',
      difficulty: 'Fondamental',
      question: `[Cycle #${cycleNumber}] Pourquoi n’a-t-on jamais besoin d’écrire \`import java.lang.String;\` ou \`import java.lang.Math;\` ?`,
      options: [
        'Parce que le package java.lang est importé implicitement par le compilateur',
        'Parce que String et Math sont des mots-clés primitifs comme int',
        'Parce que java.lang n’est pas un vrai package',
        'Uniquement depuis Java 21'
      ],
      correctIndex: 0,
      explanation: 'Tout ce qui se trouve dans `java.lang` est disponible directement sans instruction `import`.',
      takeaway: 'java.lang = seul package importé automatiquement.'
    },
    {
      id: `c${cycleNumber}-ch3-qcm-3`,
      type: 'qcm',
      chapter: 'CH3',
      difficulty: 'Fondamental',
      question: `[Cycle #${cycleNumber}] Si le fichier \`src/${c.pkg.replace(/\./g, '/')}/${c.cls}.java\` déclare \`package ${c.pkg};\`, quel est son nom qualifié ?`,
      options: [
        `${c.pkg}.${c.cls}`,
        `src.${c.pkg}.${c.cls}`,
        `${c.cls}`,
        `${c.pkg}/${c.cls}.java`
      ],
      correctIndex: 0,
      explanation: `Le nom qualifié associe le nom du package et le nom de la classe séparés par un point : \`${c.pkg}.${c.cls}\`.`,
      takeaway: `Nom qualifié = ${c.pkg}.${c.cls}.`
    },
    {
      id: `c${cycleNumber}-ch3-qcm-4`,
      type: 'qcm',
      chapter: 'CH3',
      difficulty: 'Intermédiaire',
      question: `[Cycle #${cycleNumber}] Quel package standard contient les classes utilitaires \`Arrays\` et \`ArrayList\` ?`,
      options: ['java.util', 'java.lang', 'java.nio.file', 'java.time'],
      correctIndex: 0,
      explanation: '`java.util` regroupe les collections et utilitaires comme `ArrayList` et `Arrays` (slide 36).',
      takeaway: 'java.util -> ArrayList, Arrays.'
    },
    {
      id: `c${cycleNumber}-ch3-qcm-5`,
      type: 'qcm',
      chapter: 'CH3',
      difficulty: 'Piège classique',
      question: `[Cycle #${cycleNumber}] Dans un fichier source Java comportant un package et un import, quel est le seul ordre syntaxiquement valide ?`,
      options: [
        '1. package  ->  2. import  ->  3. déclaration de classe',
        '1. import  ->  2. package  ->  3. déclaration de classe',
        '1. déclaration de classe  ->  2. package  ->  3. import',
        'L’ordre n’a aucune importance pour javac'
      ],
      correctIndex: 0,
      explanation: 'La déclaration `package` doit toujours être la première instruction du fichier (hors commentaires), suivie des `import`, puis de la classe.',
      takeaway: 'Ordre strict : package -> import -> class.'
    },
    {
      id: `c${cycleNumber}-ch3-qcm-6`,
      type: 'qcm',
      chapter: 'CH3',
      difficulty: 'Intermédiaire',
      question: `[Cycle #${cycleNumber}] Dans une application multi-classes, quelle classe doit être passée en argument à la commande \`java\` au lancement ?`,
      options: [
        'La classe qui contient le point d’entrée public static void main(String[] args)',
        'La plus petite classe du projet par ordre alphabétique',
        'Toutes les classes séparées par des espaces',
        'Uniquement la classe qui ne dépend d’aucune autre'
      ],
      correctIndex: 0,
      explanation: 'Le lanceur `java` démarre l’exécution en invoquant la méthode `main` de la classe ciblée (slide 34).',
      takeaway: 'Lancement : java <ClasseContenantMain>.'
    },
    {
      id: `c${cycleNumber}-ch3-fill-1`,
      type: 'code_fill',
      chapter: 'CH3',
      difficulty: 'Fondamental',
      question: `[Cycle #${cycleNumber}] Complétez l’en-tête du fichier \`src/${c.pkg.replace(/\./g, '/')}/${c.cls}.java\` qui utilise \`ArrayList\` et \`LocalDate\`.`,
      codeTemplate: `[BLANK_0] ${c.pkg};

[BLANK_1] java.util.ArrayList;
[BLANK_2] java.time.LocalDate;

public [BLANK_3] ${c.cls} {
}`,
      blanks: [
        { options: ['package', 'import', 'namespace', 'module'], correctIndex: 0 },
        { options: ['import', 'package', 'using', 'require'], correctIndex: 0 },
        { options: ['import', 'package', 'include', 'from'], correctIndex: 0 },
        { options: ['class', 'struct', 'object', 'interface'], correctIndex: 0 }
      ],
      explanation: 'Le mot-clé `package` déclare l’espace de noms du fichier courant, tandis que `import` importe des types depuis d’autres packages.',
      takeaway: 'package pour déclarer son espace ; import pour utiliser celui des autres.'
    },
    {
      id: `c${cycleNumber}-ch3-fill-2`,
      type: 'code_fill',
      chapter: 'CH3',
      difficulty: 'Intermédiaire',
      question: `[Cycle #${cycleNumber}] Complétez les éléments à vérifier lors de la lecture autonome d’une API (Slide 51).`,
      codeTemplate: `1. Chercher le nom [BLANK_0] du type dans l'API du projet.
2. Lire la [BLANK_1] : paramètres, type de retour et mot-clé [BLANK_2].
3. Lire le [BLANK_3] : préconditions, effets et exceptions annoncées.`,
      blanks: [
        { options: ['qualifié', 'abrégé', 'binaire', 'local'], correctIndex: 0 },
        { options: ['signature', 'licence', 'version JVM', 'variable PATH'], correctIndex: 0 },
        { options: ['static', 'private', 'package', 'extends'], correctIndex: 0 },
        { options: ['contrat', 'bytecode', 'manifeste', 'terminal'], correctIndex: 0 }
      ],
      explanation: 'Nom qualifié, signature et contrat sont les trois piliers de lecture de documentation Java.',
      takeaway: 'Nom qualifié + Signature + Contrat.'
    },
    {
      id: `c${cycleNumber}-ch3-open-1`,
      type: 'open_text',
      chapter: 'CH3',
      difficulty: 'Fondamental',
      question: `[Cycle #${cycleNumber}] À quoi servent les packages en Java et quelle correspondance imposent-ils sur le système de fichiers ?`,
      modelAnswer:
        'Un package regroupe des classes sous un espace de noms afin d’organiser le projet et d’éviter les conflits de noms. Il impose une correspondance stricte entre le nom qualifié (ex. miage.Bonjour) et l’arborescence des répertoires (miage/Bonjour.class).',
      keywords: ['espace de noms', 'conflits', 'arborescence', 'répertoires', 'nom qualifié'],
      explanation: 'Chaque point `.` dans un nom de package correspond à un niveau de sous-répertoire.',
      takeaway: 'Package = espace de noms + arborescence de dossiers.'
    },
    {
      id: `c${cycleNumber}-ch3-challenge-1`,
      type: 'code_challenge',
      chapter: 'CH3',
      difficulty: 'Pratique',
      question: `[Cycle #${cycleNumber}] Écrivez le fichier complet \`src/${c.pkg.replace(/\./g, '/')}/${c.cls}.java\` (package \`${c.pkg}\`) qui importe \`java.time.LocalDate\`, crée la date \`LocalDate.of(${dt.y}, ${dt.m}, ${dt.d})\`, ajoute \`${dt.add}\` jour(s) et affiche le résultat.`,
      starterCode: `// Déclarez le package ${c.pkg}, importez LocalDate et écrivez ${c.cls}
`,
      expectedRequirements: [
        { label: `Déclaration package ${c.pkg};`, regex: new RegExp(`package\\s+${c.pkg.replace(/\./g, '\\.')}\\s*;`) },
        { label: 'Import de java.time.LocalDate', regex: /import\s+java\.time\.LocalDate\s*;/ },
        { label: `Classe publique ${c.cls}`, regex: new RegExp(`public\\s+class\\s+${c.cls}`) },
        { label: 'Méthode main(String[] args)', regex: /public\s+static\s+void\s+main\s*\(\s*String\s*\[\s*\]\s*args\s*\)/ },
        { label: `Appel LocalDate.of(${dt.y}, ${dt.m}, ${dt.d})`, regex: new RegExp(`LocalDate\\.of\\s*\\(\\s*${dt.y}\\s*,\\s*${dt.m}\\s*,\\s*${dt.d}\\s*\\)`) },
        { label: `Appel plusDays(${dt.add})`, regex: new RegExp(`plusDays\\s*\\(\\s*${dt.add}\\s*\\)`) }
      ],
      sampleSolution: `package ${c.pkg};

import java.time.LocalDate;

public class ${c.cls} {
    public static void main(String[] args) {
        LocalDate d = LocalDate.of(${dt.y}, ${dt.m}, ${dt.d});
        System.out.println(d.plusDays(${dt.add}));
    }
}`,
      simulatedInputArgs: [],
      simulatedOutput: dt.res,
      explanation: `Ce programme compile avec \`javac -d ${c.outDir} src/${c.pkg.replace(/\./g, '/')}/${c.cls}.java\` et s'exécute avec \`java -cp ${c.outDir} ${c.pkg}.${c.cls}\`.`,
      takeaway: 'Respectez l’ordre package -> import -> class.'
    },

    // --- CH4 ---
    {
      id: `c${cycleNumber}-ch4-qcm-1`,
      type: 'qcm',
      chapter: 'CH4',
      difficulty: 'Piège classique',
      question: `[Cycle #${cycleNumber}] Le fichier compilé se trouve à \`${c.outDir}/${c.pkg.replace(/\./g, '/')}/${c.cls}.class\`. Quelle commande lance l’application depuis la racine du projet ?`,
      options: [
        `java -cp ${c.outDir} ${c.pkg}.${c.cls}`,
        `java -cp ${c.outDir}/${c.pkg.replace(/\./g, '/')} ${c.cls}`,
        `java -cp ${c.outDir} ${c.pkg}/${c.cls}.class`,
        `java ${c.outDir}.${c.pkg}.${c.cls}`
      ],
      correctIndex: 0,
      explanation: `Le classpath pointe sur \`${c.outDir}\` (la racine) et on passe le nom qualifié \`${c.pkg}.${c.cls}\`.`,
      takeaway: `java -cp ${c.outDir} ${c.pkg}.${c.cls}`
    },
    {
      id: `c${cycleNumber}-ch4-qcm-2`,
      type: 'qcm',
      chapter: 'CH4',
      difficulty: 'Piège classique',
      question: `[Cycle #${cycleNumber}] Sous **Linux / macOS**, quelle commande exécute \`${c.pkg}.${c.cls}\` en incluant le dossier \`${c.outDir}\` et l’archive \`${c.jar}\` ?`,
      options: [
        `java -cp "${c.outDir}:${c.jar}" ${c.pkg}.${c.cls}`,
        `java -cp "${c.outDir};${c.jar}" ${c.pkg}.${c.cls}`,
        `java -cp "${c.outDir} ${c.jar}" ${c.pkg}.${c.cls}`,
        `javac -cp "${c.outDir}:${c.jar}" ${c.pkg}.${c.cls}`
      ],
      correctIndex: 0,
      explanation: 'Sous Linux et macOS, le séparateur d’entrées dans `-cp` est le deux-points `:`.',
      takeaway: 'Linux/macOS -> ":" | Windows -> ";".'
    },
    {
      id: `c${cycleNumber}-ch4-qcm-3`,
      type: 'qcm',
      chapter: 'CH4',
      difficulty: 'Intermédiaire',
      question: `[Cycle #${cycleNumber}] Vous avez oublié d’ajouter \`${c.jar}\` dans \`-cp\` au moment de lancer \`java\`, alors que le code avait bien compilé avec ce JAR. Quelle erreur risquez-vous d’obtenir dès qu’une classe du JAR est utilisée ?`,
      options: [
        'NoClassDefFoundError',
        'UnsupportedClassVersionError',
        'Erreur de syntaxe javac',
        'OutOfMemoryError'
      ],
      correctIndex: 0,
      explanation: '`NoClassDefFoundError` se produit lorsque la classe était présente à la compilation mais introuvable dans le classpath au moment de l’exécution.',
      takeaway: 'Présent à la compilation mais absent au runtime -> NoClassDefFoundError.'
    },
    {
      id: `c${cycleNumber}-ch4-qcm-4`,
      type: 'qcm',
      chapter: 'CH4',
      difficulty: 'Fondamental',
      question: `[Cycle #${cycleNumber}] Que fait l’option \`-d ${c.outDir}\` lors de l’appel à \`javac\` ?`,
      options: [
        `Elle crée les sous-dossiers du package à l’intérieur de ${c.outDir} et y dépose les .class`,
        `Elle supprime les commentaires Javadoc`,
        `Elle désassemble les fichiers du dossier ${c.outDir}`,
        `Elle ajoute ${c.outDir} à la variable système PATH`
      ],
      correctIndex: 0,
      explanation: `\`javac -d ${c.outDir}\` organise automatiquement les fichiers \`.class\` selon leur hiérarchie de packages dans \`${c.outDir}\`.`,
      takeaway: '-d = répertoire de destination du bytecode.'
    },
    {
      id: `c${cycleNumber}-ch4-qcm-5`,
      type: 'qcm',
      chapter: 'CH4',
      difficulty: 'Fondamental',
      question: `[Cycle #${cycleNumber}] Votre terminal affiche \`javac : le terme 'javac' n'est pas reconnu...\`. Quelle configuration faut-il vérifier en priorité ?`,
      options: [
        'La variable système PATH (et l’installation du JDK)',
        'L’option -cp de la commande java',
        'La déclaration package du fichier .java',
        'Le séparateur ; vs : dans le classpath'
      ],
      correctIndex: 0,
      explanation: 'Le système d’exploitation utilise `PATH` pour localiser les binaires exécutables comme `javac` et `java`.',
      takeaway: 'Commande javac introuvable -> vérifier PATH et l’installation du JDK.'
    },
    {
      id: `c${cycleNumber}-ch4-qcm-6`,
      type: 'qcm',
      chapter: 'CH4',
      difficulty: 'Intermédiaire',
      question: `[Cycle #${cycleNumber}] Quelle option abrégée est strictement équivalente à \`--class-path\` ou \`-classpath\` dans les commandes \`javac\` et \`java\` ?`,
      options: ['-cp', '-d', '-c', '-p'],
      correctIndex: 0,
      explanation: '`-cp` est l’option standard courte pour définir le classpath lors de la compilation (`javac -cp ...`) et de l’exécution (`java -cp ...`).',
      takeaway: '-cp = raccourci officiel de -classpath.'
    },
    {
      id: `c${cycleNumber}-ch4-fill-1`,
      type: 'code_fill',
      chapter: 'CH4',
      difficulty: 'Intermédiaire',
      question: `[Cycle #${cycleNumber}] Complétez les commandes de compilation et d’exécution sous **Windows** pour \`${c.pkg}.${c.cls}\` utilisant \`${c.jar}\` et le dossier de sortie \`${c.outDir}\`.`,
      codeTemplate: `# 1. Compilation :
javac [BLANK_0] "${c.jar}" [BLANK_1] ${c.outDir} src/${c.pkg.replace(/\./g, '/')}/${c.cls}.java

# 2. Exécution sous Windows :
java -cp "${c.outDir}[BLANK_2]${c.jar}" [BLANK_3]`,
      blanks: [
        { options: ['-cp', '-d', '-jar', '-version'], correctIndex: 0 },
        { options: ['-d', '-cp', '-release', '-o'], correctIndex: 0 },
        { options: [';', ':', ',', '+'], correctIndex: 0 },
        { options: [`${c.pkg}.${c.cls}`, `${c.cls}`, `${c.outDir}.${c.pkg}.${c.cls}`, `src.${c.pkg}.${c.cls}`], correctIndex: 0 }
      ],
      explanation: `Sous Windows, on utilise le point-virgule \`;\` dans \`-cp "${c.outDir};${c.jar}"\` et le nom qualifié \`${c.pkg}.${c.cls}\`.`,
      takeaway: 'Windows = ";" | Nom qualifié = package.Classe.'
    },
    {
      id: `c${cycleNumber}-ch4-fill-2`,
      type: 'code_fill',
      chapter: 'CH4',
      difficulty: 'Fondamental',
      question: `[Cycle #${cycleNumber}] Associez chaque message d’erreur à son diagnostic précis (Slide 45).`,
      codeTemplate: `1. Could not find or load main class -> [BLANK_0]
2. NoClassDefFoundError              -> [BLANK_1]
3. UnsupportedClassVersionError      -> [BLANK_2]`,
      blanks: [
        { options: ['Nom qualifié ou classpath de la classe principale incorrect', 'JVM trop ancienne', 'Erreur de syntaxe dans main'], correctIndex: 0 },
        { options: ['Classe dépendante non chargeable au runtime ou init échouée', 'Fichier .java manquant', 'Mot-clé void oublié'], correctIndex: 0 },
        { options: ['Runtime JVM trop ancien pour la version du bytecode', 'Archive JAR corrompue', 'Argument args[0] absent'], correctIndex: 0 }
      ],
      explanation: 'Ces trois erreurs de chargement de classes ont des causes distinctes qu’il faut savoir diagnostiquer rapidement en TP et à l’examen.',
      takeaway: 'Distinguez bien ces 3 exceptions/erreurs de chargement.'
    },
    {
      id: `c${cycleNumber}-ch4-open-1`,
      type: 'open_text',
      chapter: 'CH4',
      difficulty: 'Fondamental',
      question: `[Cycle #${cycleNumber}] Donnez la réponse aux 3 questions de l’Activité 2 du cours (Slide 46) pour un fichier compilé \`${c.outDir}/${c.pkg.replace(/\./g, '/')}/${c.cls}.class\` : 1) Quel classpath utiliser ? 2) Quel nom transmettre à java ? 3) Quelle commande complète lancer ?`,
      modelAnswer:
        `1) Le classpath à utiliser est la racine "${c.outDir}". 2) Le nom à transmettre à java est le nom qualifié "${c.pkg}.${c.cls}". 3) La commande complète à lancer est : java -cp ${c.outDir} ${c.pkg}.${c.cls}`,
      keywords: [c.outDir, `${c.pkg}.${c.cls}`, '-cp', 'java'],
      explanation: 'La racine du package est toujours le dossier parent du premier segment du package.',
      takeaway: `java -cp ${c.outDir} ${c.pkg}.${c.cls}`
    },
    {
      id: `c${cycleNumber}-ch4-open-2`,
      type: 'open_text',
      chapter: 'CH4',
      difficulty: 'Intermédiaire',
      question: `[Cycle #${cycleNumber}] Quelle différence syntaxique faut-il appliquer dans l’option \`-cp\` lorsqu’on passe d’un poste Linux/macOS à un poste Windows avec plusieurs éléments dans le classpath ?`,
      modelAnswer:
        'Le caractère séparateur entre les entrées du classpath change selon le système d’exploitation : sous Linux et macOS on utilise le deux-points (:) comme dans -cp "out:lib/outils.jar", tandis que sous Windows on utilise le point-virgule (;) comme dans -cp "out;lib/outils.jar".',
      keywords: ['séparateur', 'linux', ':', 'windows', ';'],
      explanation: 'Oublier d’entourer le classpath de guillemets sous Linux/bash quand on utilise `;` peut même faire interpréter `;` comme une fin de commande shell !',
      takeaway: 'Toujours entourer -cp "..." de guillemets et utiliser ":" (Unix) ou ";" (Windows).'
    },
    {
      id: `c${cycleNumber}-ch4-challenge-1`,
      type: 'code_challenge',
      chapter: 'CH4',
      difficulty: 'Pratique',
      question: `[Cycle #${cycleNumber}] Écrivez les deux commandes terminal pour compiler \`src/${c.pkg.replace(/\./g, '/')}/${c.cls}.java\` vers \`${c.outDir}\` avec \`${c.jar}\`, puis exécuter l’application sous **Linux/macOS**.`,
      starterCode: `# 1. Compilation avec javac
# 2. Exécution sous Linux / macOS avec java
`,
      expectedRequirements: [
        { label: `Compilation javac avec -cp "${c.jar}"`, regex: new RegExp(`javac[\\s\\S]*-cp\\s+["']?${c.jar.replace('/', '\\/')}["']?`) },
        { label: `Destination -d ${c.outDir}`, regex: new RegExp(`-d\\s+${c.outDir}`) },
        { label: `Source src/${c.pkg.replace(/\./g, '/')}/${c.cls}.java`, regex: new RegExp(`src\\/${c.pkg.replace(/\./g, '\\/')}\\/${c.cls}\\.java`) },
        { label: `Exécution Linux/macOS avec séparateur ":"`, regex: new RegExp(`java[\\s\\S]*-cp\\s+["']?${c.outDir}:${c.jar.replace('/', '\\/')}["']?`) },
        { label: `Nom qualifié ${c.pkg}.${c.cls}`, regex: new RegExp(`${c.pkg.replace(/\./g, '\\.')}\\.${c.cls}`) }
      ],
      sampleSolution: `javac -cp "${c.jar}" -d ${c.outDir} src/${c.pkg.replace(/\./g, '/')}/${c.cls}.java
java -cp "${c.outDir}:${c.jar}" ${c.pkg}.${c.cls}`,
      simulatedInputArgs: [],
      simulatedOutput: `[javac OK -> ${c.outDir}/${c.pkg.replace(/\./g, '/')}/${c.cls}.class]\n[JVM Linux/macOS OK -> ${c.pkg}.${c.cls} exécutée]`,
      explanation: 'La syntaxe avec `:` est propre aux systèmes Unix (Linux, macOS).',
      takeaway: `java -cp "${c.outDir}:${c.jar}" ${c.pkg}.${c.cls}`
    },
    {
      id: `c${cycleNumber}-ch4-challenge-2`,
      type: 'code_challenge',
      chapter: 'CH4',
      difficulty: 'Pratique',
      question: `[Cycle #${cycleNumber}] Écrivez un programme Java complet dans \`src/${c.pkg.replace(/\./g, '/')}/TestClasspath.java\` (package \`${c.pkg}\`) qui importe \`java.util.Arrays\` et affiche \`Arrays.toString(args)\` dans \`main\`.`,
      starterCode: `package ${c.pkg};

// Importez java.util.Arrays et complétez TestClasspath
`,
      expectedRequirements: [
        { label: `Déclaration package ${c.pkg};`, regex: new RegExp(`package\\s+${c.pkg.replace(/\./g, '\\.')}\\s*;`) },
        { label: 'Import java.util.Arrays;', regex: /import\s+java\.util\.Arrays\s*;/ },
        { label: 'Classe publique TestClasspath', regex: /public\s+class\s+TestClasspath/ },
        { label: 'Méthode main(String[] args)', regex: /public\s+static\s+void\s+main\s*\(\s*String\s*\[\s*\]\s*args\s*\)/ },
        { label: 'Appel Arrays.toString(args)', regex: /Arrays\.toString\s*\(\s*args\s*\)/ },
        { label: 'Affichage System.out.println', regex: /System\.out\.println\s*\(/ }
      ],
      sampleSolution: `package ${c.pkg};

import java.util.Arrays;

public class TestClasspath {
    public static void main(String[] args) {
        System.out.println(Arrays.toString(args));
    }
}`,
      simulatedInputArgs: [c.arg1, c.arg2],
      simulatedOutput: `[${c.arg1}, ${c.arg2}]`,
      explanation: '`Arrays.toString(args)` (de `java.util.Arrays`, slide 36) formate proprement le contenu d’un tableau Java.',
      takeaway: 'java.util.Arrays.toString(tab) pour afficher un tableau en Java.'
    }
  ];

  return generated;
}

// Utilitaire de mélange aléatoire (Fisher-Yates)
function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// ============================================================================
// COMPOSANT PRINCIPAL : APPLICATION DE RÉVISION POO JAVA (L3 MIAGE)
// ============================================================================
export default function App() {
  // Gestion des cycles (Cycle #1 = 50 exercices initiaux, Cycle #2+ générés à 100 %)
  const [cycleNumber, setCycleNumber] = useState(1);
  const [completedCycles, setCompletedCycles] = useState([]);
  const [questionBank, setQuestionBank] = useState(INITIAL_QUESTIONS);

  // Navigation et filtres
  const [view, setView] = useState('dashboard'); // 'dashboard' | 'quiz' | 'summary' | 'memo'
  const [formatFilter, setFormatFilter] = useState('all'); // 'all' | 'qcm' | 'code_fill' | 'open_text' | 'code_challenge'
  const [activeQuestions, setActiveQuestions] = useState([]);
  const [quizTitle, setQuizTitle] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  // États des réponses utilisateur
  const [selectedOption, setSelectedOption] = useState(null); // number (qcm), number[] (code_fill), string (open_text / code_challenge)
  const [isValidated, setIsValidated] = useState(false);
  const [sessionAnswers, setSessionAnswers] = useState({});
  const [globalHistory, setGlobalHistory] = useState({});
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set());

  // États spécifiques aux exercices ouverts et défis de code
  const [compilerOutput, setCompilerOutput] = useState(null);
  const [openSelfScore, setOpenSelfScore] = useState(null); // true | false | null

  // Réinitialiser l'état de réponse selon le format de la question
  const getInitialAnswerState = (question) => {
    if (!question) return null;
    if (question.type === 'code_fill') {
      return new Array(question.blanks.length).fill(null);
    }
    if (question.type === 'open_text') {
      return '';
    }
    if (question.type === 'code_challenge') {
      return question.starterCode || '';
    }
    return null;
  };

  // Vérifier si l'utilisateur a saisi une réponse complète avant validation
  const isAnswerComplete = (question, answerState) => {
    if (!question) return false;
    if (question.type === 'code_fill') {
      return Array.isArray(answerState) && answerState.every((val) => val !== null);
    }
    if (question.type === 'open_text') {
      return typeof answerState === 'string' && answerState.trim().length >= 5;
    }
    if (question.type === 'code_challenge') {
      return typeof answerState === 'string' && answerState.trim().length >= 10;
    }
    return answerState !== null;
  };

  // Évaluer la réponse selon le format
  const evaluateAnswer = (question, answerState, extraResult = null) => {
    if (question.type === 'code_fill') {
      return question.blanks.every((blank, idx) => answerState[idx] === blank.correctIndex);
    }
    if (question.type === 'open_text') {
      if (extraResult !== null) return extraResult;
      const lower = (answerState || '').toLowerCase();
      const matched = question.keywords.filter((kw) => lower.includes(kw.toLowerCase()));
      return matched.length >= Math.ceil(question.keywords.length * 0.5);
    }
    if (question.type === 'code_challenge') {
      if (extraResult !== null) return extraResult;
      return question.expectedRequirements.every((req) => req.regex.test(answerState || ''));
    }
    return answerState === question.correctIndex;
  };

  // Simulateur de compilation javac & exécution java pour les défis de code
  const runJavaSimulator = (question, codeText) => {
    const trimmed = (codeText || '').trim();
    const checks = question.expectedRequirements.map((req) => ({
      label: req.label,
      passed: req.regex.test(trimmed)
    }));

    // Vérification basique des accolades pour un code Java
    const isShellCommand = question.starterCode.trim().startsWith('#');
    let braceError = null;
    if (!isShellCommand) {
      const openBraces = (trimmed.match(/\{/g) || []).length;
      const closeBraces = (trimmed.match(/\}/g) || []).length;
      if (openBraces !== closeBraces) {
        braceError = `Erreur de compilation javac : nombre d'accolades déséquilibré (${openBraces} '{' contre ${closeBraces} '}').`;
      }
    }

    const allPassed = !braceError && checks.every((c) => c.passed);

    setCompilerOutput({
      compiled: allPassed,
      braceError,
      checks,
      stdout: allPassed ? question.simulatedOutput : null
    });

    return allPassed;
  };

  // Démarrer une session d'exercices
  const startQuiz = (questionsList, title) => {
    if (!questionsList || questionsList.length === 0) return;
    setActiveQuestions(questionsList);
    setQuizTitle(title);
    setCurrentIndex(0);
    setSelectedOption(getInitialAnswerState(questionsList[0]));
    setIsValidated(false);
    setCompilerOutput(null);
    setOpenSelfScore(null);
    setSessionAnswers({});
    setView('quiz');
  };

  // Filtrer par format
  const filterQuestionsByFormat = (list, format = formatFilter) => {
    if (format === 'all') return list;
    return list.filter((q) => q.type === format);
  };

  // Démarrer par chapitre
  const startChapterQuiz = (chapterId, overrideFormat = formatFilter) => {
    const chapter = CHAPTERS.find((c) => c.id === chapterId);
    const chapterQuestions = questionBank.filter((q) => q.chapter === chapterId);
    const filtered = filterQuestionsByFormat(chapterQuestions, overrideFormat);
    const labels = {
      qcm: ' — QCM',
      code_fill: ' — À compléter',
      open_text: ' — Questions ouvertes',
      code_challenge: ' — Défis Code'
    };
    const suffix = labels[overrideFormat] || '';
    startQuiz(filtered, `[Cycle #${cycleNumber}] ${chapter.number} — ${chapter.title}${suffix}`);
  };

  // Démarrer un examen blanc
  const startExamQuiz = (count) => {
    const pool = filterQuestionsByFormat(questionBank);
    const source = pool.length >= count ? pool : questionBank;
    const shuffled = shuffleArray(source).slice(0, Math.min(count, source.length));
    startQuiz(shuffled, `[Cycle #${cycleNumber}] Examen Blanc L3 MIAGE (${shuffled.length} questions)`);
  };

  // Démarrer les questions ratées ou marquées
  const startMissedQuiz = () => {
    const missed = questionBank.filter((q) => globalHistory[q.id] === false);
    if (missed.length > 0) {
      startQuiz(shuffleArray(missed), `[Cycle #${cycleNumber}] Rattrapage ciblé (${missed.length} erreurs)`);
    }
  };

  const startBookmarkedQuiz = () => {
    const bookmarked = questionBank.filter((q) => bookmarkedIds.has(q.id));
    if (bookmarked.length > 0) {
      startQuiz(bookmarked, `[Cycle #${cycleNumber}] Questions marquées « À revoir » (${bookmarked.length})`);
    }
  };

  // Valider la réponse courante
  const handleValidate = () => {
    const currentQ = activeQuestions[currentIndex];
    if (!isAnswerComplete(currentQ, selectedOption)) return;

    let isCorrect = false;
    if (currentQ.type === 'code_challenge') {
      isCorrect = runJavaSimulator(currentQ, selectedOption);
    } else if (currentQ.type === 'open_text') {
      // Détection automatique de mots-clés par défaut, modifiable ensuite par auto-évaluation
      isCorrect = evaluateAnswer(currentQ, selectedOption, null);
      setOpenSelfScore(isCorrect);
    } else {
      isCorrect = evaluateAnswer(currentQ, selectedOption);
    }

    setIsValidated(true);

    setSessionAnswers((prev) => ({
      ...prev,
      [currentQ.id]: { userAnswer: selectedOption, isCorrect }
    }));

    setGlobalHistory((prev) => {
      const updated = { ...prev, [currentQ.id]: isCorrect };
      const allCorrect = questionBank.every((q) => updated[q.id] === true);
      if (allCorrect) {
        setCompletedCycles((prevCycles) =>
          prevCycles.includes(cycleNumber) ? prevCycles : [...prevCycles, cycleNumber]
        );
      }
      return updated;
    });
  };

  // Permettre à l'étudiant d'ajuster son auto-évaluation sur les questions ouvertes
  const handleOverrideOpenScore = (manualResult) => {
    const currentQ = activeQuestions[currentIndex];
    setOpenSelfScore(manualResult);

    setSessionAnswers((prev) => ({
      ...prev,
      [currentQ.id]: { userAnswer: selectedOption, isCorrect: manualResult }
    }));

    setGlobalHistory((prev) => {
      const updated = { ...prev, [currentQ.id]: manualResult };
      const allCorrect = questionBank.every((q) => updated[q.id] === true);
      if (allCorrect) {
        setCompletedCycles((prevCycles) =>
          prevCycles.includes(cycleNumber) ? prevCycles : [...prevCycles, cycleNumber]
        );
      }
      return updated;
    });
  };

  // Générer automatiquement un nouveau cycle de 50 exercices inédits
  const handleStartNextCycle = () => {
    const nextCycle = cycleNumber + 1;
    const newQuestions = generateNewJavaCycle(nextCycle);
    setCycleNumber(nextCycle);
    setQuestionBank(newQuestions);
    setGlobalHistory({});
    setSessionAnswers({});
    setBookmarkedIds(new Set());
    setView('dashboard');
  };

  const handleReturnToCycleOne = () => {
    setCycleNumber(1);
    setQuestionBank(INITIAL_QUESTIONS);
    setGlobalHistory({});
    setSessionAnswers({});
    setBookmarkedIds(new Set());
    setView('dashboard');
  };

  // Navigation dans la session
  const handleNext = () => {
    if (currentIndex < activeQuestions.length - 1) {
      const nextIdx = currentIndex + 1;
      const nextQ = activeQuestions[nextIdx];
      setCurrentIndex(nextIdx);
      const existing = sessionAnswers[nextQ.id];
      if (existing) {
        setSelectedOption(existing.userAnswer);
        setIsValidated(true);
        setOpenSelfScore(existing.isCorrect);
        if (nextQ.type === 'code_challenge') runJavaSimulator(nextQ, existing.userAnswer);
      } else {
        setSelectedOption(getInitialAnswerState(nextQ));
        setIsValidated(false);
        setCompilerOutput(null);
        setOpenSelfScore(null);
      }
    } else {
      setView('summary');
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      const prevIdx = currentIndex - 1;
      const prevQ = activeQuestions[prevIdx];
      setCurrentIndex(prevIdx);
      const existing = sessionAnswers[prevQ.id];
      if (existing) {
        setSelectedOption(existing.userAnswer);
        setIsValidated(true);
        setOpenSelfScore(existing.isCorrect);
        if (prevQ.type === 'code_challenge') runJavaSimulator(prevQ, existing.userAnswer);
      } else {
        setSelectedOption(getInitialAnswerState(prevQ));
        setIsValidated(false);
        setCompilerOutput(null);
        setOpenSelfScore(null);
      }
    }
  };

  const toggleBookmark = (questionId) => {
    setBookmarkedIds((prev) => {
      const copy = new Set(prev);
      if (copy.has(questionId)) copy.delete(questionId);
      else copy.add(questionId);
      return copy;
    });
  };

  // Statistiques globales
  const stats = useMemo(() => {
    const total = questionBank.length;
    const answered = questionBank.filter((q) => globalHistory[q.id] !== undefined).length;
    const correct = questionBank.filter((q) => globalHistory[q.id] === true).length;
    const missed = questionBank.filter((q) => globalHistory[q.id] === false).length;
    const qcmCount = questionBank.filter((q) => q.type === 'qcm').length;
    const fillCount = questionBank.filter((q) => q.type === 'code_fill').length;
    const openCount = questionBank.filter((q) => q.type === 'open_text').length;
    const challengeCount = questionBank.filter((q) => q.type === 'code_challenge').length;

    const byChapter = {};
    CHAPTERS.forEach((ch) => {
      const qs = questionBank.filter((q) => q.chapter === ch.id);
      const chAnswered = qs.filter((q) => globalHistory[q.id] !== undefined).length;
      const chCorrect = qs.filter((q) => globalHistory[q.id] === true).length;
      byChapter[ch.id] = { total: qs.length, answered: chAnswered, correct: chCorrect };
    });

    return {
      total,
      answered,
      correct,
      missed,
      qcmCount,
      fillCount,
      openCount,
      challengeCount,
      byChapter,
      isCycleMastered: total > 0 && correct === total
    };
  }, [questionBank, globalHistory]);

  // ==========================================================================
  // RENDU DES FORMATS D'EXERCICES SPÉCIFIQUES
  // ==========================================================================

  // 1. Texte / Code à trous (Menus déroulants intégrés)
  const renderCodeFillEditor = (question) => {
    const currentBlanks = Array.isArray(selectedOption)
      ? selectedOption
      : new Array(question.blanks.length).fill(null);

    const handleBlankChange = (blankIndex, optionIndex) => {
      if (isValidated) return;
      const updated = [...currentBlanks];
      updated[blankIndex] = optionIndex === '' ? null : Number(optionIndex);
      setSelectedOption(updated);
    };

    const parts = question.codeTemplate.split(/(\[BLANK_\d+\])/g);

    return (
      <div className="space-y-4">
        <div className="bg-slate-900 text-slate-100 rounded-xl p-5 border border-slate-700 shadow-inner overflow-x-auto">
          <div className="flex items-center justify-between text-xs text-slate-400 pb-3 mb-3 border-b border-slate-800">
            <span className="font-mono flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-amber-400" />
              Complétion interactive — Sélectionnez chaque élément
            </span>
            <span>{question.blanks.length} emplacements</span>
          </div>

          <pre className="font-mono text-xs sm:text-sm leading-8 whitespace-pre-wrap">
            {parts.map((part, idx) => {
              const match = part.match(/^\[BLANK_(\d+)\]$/);
              if (!match) return <span key={idx}>{part}</span>;

              const bIdx = Number(match[1]);
              const blankDef = question.blanks[bIdx];
              const chosen = currentBlanks[bIdx];
              const isBlankCorrect = chosen === blankDef.correctIndex;

              let selectStyle =
                'bg-slate-800 text-amber-300 border-slate-600 focus:border-amber-400 focus:ring-1 focus:ring-amber-400';
              if (isValidated) {
                selectStyle = isBlankCorrect
                  ? 'bg-emerald-950/90 text-emerald-300 border-emerald-500 font-semibold'
                  : 'bg-rose-950/90 text-rose-300 border-rose-500 font-semibold line-through';
              } else if (chosen !== null) {
                selectStyle = 'bg-indigo-950/90 text-indigo-200 border-indigo-400 font-semibold';
              }

              return (
                <select
                  key={idx}
                  disabled={isValidated}
                  value={chosen === null ? '' : chosen}
                  onChange={(e) => handleBlankChange(bIdx, e.target.value)}
                  className={`mx-1 my-0.5 px-2.5 py-1 rounded-md border font-mono text-xs sm:text-sm cursor-pointer transition-colors outline-none ${selectStyle}`}
                >
                  <option value="" className="bg-slate-900 text-slate-400">
                    -- #{bIdx + 1} --
                  </option>
                  {blankDef.options.map((opt, optIdx) => (
                    <option key={optIdx} value={optIdx} className="bg-slate-900 text-slate-100">
                      {opt}
                    </option>
                  ))}
                </select>
              );
            })}
          </pre>
        </div>

        {isValidated && (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs sm:text-sm">
            <p className="font-semibold text-slate-700 mb-2">Corrigé emplacement par emplacement :</p>
            <div className="flex flex-wrap gap-2">
              {question.blanks.map((blank, bIdx) => {
                const ok = currentBlanks[bIdx] === blank.correctIndex;
                return (
                  <span
                    key={bIdx}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono text-xs border ${
                      ok
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : 'bg-rose-50 text-rose-800 border-rose-200'
                    }`}
                  >
                    {ok ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <XCircle className="w-3.5 h-3.5 text-rose-600" />}
                    <span>#{bIdx + 1} :</span>
                    <strong>{blank.options[blank.correctIndex]}</strong>
                  </span>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  };

  // 2. Question / Réponse ouverte avec détection de mots-clés et auto-évaluation
  const renderOpenTextEditor = (question) => {
    const textVal = typeof selectedOption === 'string' ? selectedOption : '';
    const lowerText = textVal.toLowerCase();

    return (
      <div className="space-y-4">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            Rédigez votre réponse complète (comme à l’oral ou sur copie d’examen) :
          </label>
          <textarea
            rows={4}
            disabled={isValidated}
            value={textVal}
            onChange={(e) => setSelectedOption(e.target.value)}
            placeholder="Saisissez votre explication détaillée ici (minimum 5 caractères)..."
            className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all disabled:bg-slate-100"
          />
          <div className="flex items-center justify-between mt-2 text-xs text-slate-500">
            <span>Notions clés attendues : {question.keywords.length} concepts</span>
            <span>{textVal.trim().length} caractères</span>
          </div>
        </div>

        {isValidated && (
          <div className="bg-white border-2 border-indigo-200 rounded-xl p-4 space-y-3 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 flex items-center gap-1.5">
                <Eye className="w-4 h-4" />
                Réponse modèle attendue (Corrigé officiel L3 MIAGE)
              </span>
              <div className="flex flex-wrap gap-1.5">
                {question.keywords.map((kw, i) => {
                  const found = lowerText.includes(kw.toLowerCase());
                  return (
                    <span
                      key={i}
                      className={`text-[11px] px-2 py-0.5 rounded-full font-medium border ${
                        found
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-slate-100 text-slate-500 border-slate-200'
                      }`}
                    >
                      {found ? '✓ ' : ''}
                      {kw}
                    </span>
                  );
                })}
              </div>
            </div>

            <p className="text-sm text-slate-800 leading-relaxed bg-indigo-50/50 p-3 rounded-lg border border-indigo-100">
              {question.modelAnswer}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span className="text-xs font-medium text-slate-600">
                Auto-évaluation : votre réponse couvre-t-elle l’essentiel ?
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleOverrideOpenScore(true)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    openSelfScore === true
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-emerald-50'
                  }`}
                >
                  Oui, maîtrise validée
                </button>
                <button
                  type="button"
                  onClick={() => handleOverrideOpenScore(false)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    openSelfScore === false
                      ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-rose-50'
                  }`}
                >
                  Non, à revoir
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // 3. Défi Code Java / Commandes Terminal avec simulateur JDK
  const renderCodeChallengeEditor = (question) => {
    const codeVal = typeof selectedOption === 'string' ? selectedOption : question.starterCode;

    return (
      <div className="space-y-4">
        <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden shadow-md">
          <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <span className="ml-2 text-xs font-mono text-slate-300">
                Éditeur Java / Terminal JDK 21
              </span>
            </div>
            {!isValidated && (
              <button
                type="button"
                onClick={() => setSelectedOption(question.starterCode)}
                className="text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                Réinitialiser le modèle
              </button>
            )}
          </div>

          <textarea
            rows={9}
            disabled={isValidated}
            value={codeVal}
            onChange={(e) => setSelectedOption(e.target.value)}
            spellCheck={false}
            className="w-full bg-slate-950 text-emerald-300 font-mono text-xs sm:text-sm p-4 leading-relaxed outline-none resize-y disabled:opacity-85"
          />
        </div>

        {/* Résultat du simulateur javac / java */}
        {isValidated && compilerOutput && (
          <div className="rounded-xl border border-slate-300 bg-slate-900 text-slate-100 p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                <Terminal className="w-4 h-4" />
                Console Simulateur javac / java
              </span>
              <span
                className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                  compilerOutput.compiled
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                    : 'bg-rose-950 text-rose-300 border border-rose-700'
                }`}
              >
                {compilerOutput.compiled ? 'BUILD & RUN SUCCESS' : 'COMPILATION / CHECK FAILED'}
              </span>
            </div>

            {compilerOutput.braceError && (
              <div className="text-xs font-mono text-rose-300 bg-rose-950/60 border border-rose-800 p-2.5 rounded-lg">
                {compilerOutput.braceError}
              </div>
            )}

            <div className="space-y-1.5">
              <p className="text-xs text-slate-400 font-semibold">Vérifications du cahier des charges :</p>
              {compilerOutput.checks.map((chk, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-mono">
                  {chk.passed ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  ) : (
                    <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  )}
                  <span className={chk.passed ? 'text-emerald-200' : 'text-rose-300'}>
                    {chk.label}
                  </span>
                </div>
              ))}
            </div>

            {compilerOutput.compiled && compilerOutput.stdout && (
              <div className="bg-black/60 rounded-lg p-3 border border-slate-800 font-mono text-xs">
                <div className="text-slate-400 mb-1">
                  $ Sortie standard (stdout){' '}
                  {question.simulatedInputArgs?.length > 0 &&
                    `avec args = [${question.simulatedInputArgs.join(', ')}]`}
                  :
                </div>
                <pre className="text-emerald-400 whitespace-pre-wrap">{compilerOutput.stdout}</pre>
              </div>
            )}

            {!compilerOutput.compiled && (
              <div className="bg-slate-800/80 rounded-lg p-3 border border-slate-700">
                <p className="text-xs font-semibold text-amber-300 mb-1.5">
                  Solution fonctionnelle attendue :
                </p>
                <pre className="font-mono text-xs text-slate-200 whitespace-pre-wrap overflow-x-auto">
                  {question.sampleSolution}
                </pre>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  // ==========================================================================
  // VUE : EN-TÊTE PERSISTANT
  // ==========================================================================
  const renderHeader = () => (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-20 shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <div
          onClick={() => setView('dashboard')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="bg-amber-600 p-2 rounded-lg group-hover:bg-amber-500 transition-colors shadow-sm">
            <Coffee className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-lg tracking-tight text-white">
                Révision POO — Java & Plateforme
              </h1>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                Cycle #{cycleNumber}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              L3 MIAGE Paris-Saclay • Cours 1 & 2 (JDK, Bytecode, JVM, Packages, Classpath)
            </p>
          </div>
        </div>

        <nav className="flex items-center gap-2">
          <button
            onClick={() => setView('dashboard')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              view === 'dashboard'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            Tableau de bord
          </button>
          <button
            onClick={() => setView('memo')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
              view === 'memo'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Fiche de cours</span>
          </button>
          <div className="hidden sm:flex items-center gap-2 ml-3 pl-3 border-l border-slate-700 text-xs">
            <span className="text-slate-400">Maîtrise :</span>
            <span
              className={`font-bold px-2 py-0.5 rounded-full ${
                stats.isCycleMastered
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-slate-800 text-emerald-400'
              }`}
            >
              {stats.correct}/{stats.total}
            </span>
          </div>
        </nav>
      </div>
    </header>
  );

  // ==========================================================================
  // VUE : TABLEAU DE BORD (DASHBOARD)
  // ==========================================================================
  const renderDashboard = () => {
    const progressPercent = Math.round((stats.correct / stats.total) * 100);

    return (
      <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Bandeau de félicitations & génération automatique à 100 % */}
        {stats.isCycleMastered && (
          <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg border border-emerald-400/30">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/15 rounded-xl shrink-0">
                  <Trophy className="w-8 h-8 text-amber-300" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold uppercase tracking-wider bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded-full">
                      100 % Maîtrisé — Cycle #{cycleNumber} Validé
                    </span>
                  </div>
                  <h2 className="text-xl font-bold mt-1.5">
                    Félicitations ! Vous avez réussi les {stats.total} exercices du Cycle #{cycleNumber}.
                  </h2>
                  <p className="text-emerald-100 text-sm mt-1">
                    Générez maintenant le <strong>Cycle #{cycleNumber + 1}</strong> avec 50 nouveaux exercices (nouvelles classes, packages, dates, JAR et commandes terminal) pour ancrer vos automatismes avant la CCI et l’examen.
                  </p>
                </div>
              </div>
              <button
                onClick={handleStartNextCycle}
                className="shrink-0 bg-white text-emerald-900 hover:bg-emerald-50 font-bold px-5 py-3 rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-5 h-5 text-emerald-600" />
                <span>Générer le Cycle #{cycleNumber + 1} (50 ex.)</span>
              </button>
            </div>
          </div>
        )}

        {/* Section Héro & Progression */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-semibold border border-amber-200">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Cours 1 & 2 • 55 slides couvertes • Cycle #{cycleNumber}</span>
                </div>
                {completedCycles.length > 0 && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
                    <Award className="w-3.5 h-3.5" />
                    <span>Cycles validés : {completedCycles.length}</span>
                  </div>
                )}
                {cycleNumber > 1 && (
                  <button
                    onClick={handleReturnToCycleOne}
                    className="text-xs text-slate-500 hover:text-indigo-600 underline ml-1 cursor-pointer"
                  >
                    Revenir au Cycle #1
                  </button>
                )}
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Maîtrisez la Plateforme Java, la JVM et le Classpath
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Entraînez-vous sur <strong>4 formats complémentaires</strong> : <strong>{stats.qcmCount} QCM</strong>, <strong>{stats.fillCount} textes/codes à trous</strong>, <strong>{stats.openCount} questions ouvertes</strong> et <strong>{stats.challengeCount} défis de code Java & terminal</strong> avec simulateur <code>javac</code>/<code>java</code>.
              </p>
            </div>

            {/* Bloc de progression globale */}
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 min-w-[270px] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Progression Cycle #{cycleNumber}
                </span>
                <span className="text-lg font-extrabold text-indigo-600">{progressPercent}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                <div
                  className={`h-2.5 rounded-full transition-all duration-500 ${
                    stats.isCycleMastered ? 'bg-emerald-500' : 'bg-indigo-600'
                  }`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-slate-600 pt-1">
                <span>
                  <strong className="text-emerald-600">{stats.correct}</strong> maîtrisés
                </span>
                <span>
                  <strong className="text-rose-600">{stats.missed}</strong> à revoir
                </span>
                <span>
                  <strong>{stats.total - stats.answered}</strong> restants
                </span>
              </div>
            </div>
          </div>

          {/* Barre de filtre par format d'exercice */}
          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
              <Filter className="w-4 h-4 text-indigo-600" />
              <span>Format des exercices :</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: `Tous (${stats.total})` },
                { id: 'qcm', label: `QCM (${stats.qcmCount})` },
                { id: 'code_fill', label: `À compléter (${stats.fillCount})` },
                { id: 'open_text', label: `Questions ouvertes (${stats.openCount})` },
                { id: 'code_challenge', label: `Code fonctionnel (${stats.challengeCount})` }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFormatFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    formatFilter === tab.id
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Boutons d'accès rapide aux modes d'entraînement */}
          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
            <button
              onClick={() => startExamQuiz(15)}
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors shadow-sm cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>Examen Blanc Rapide (15 ex.)</span>
            </button>

            <button
              onClick={() => startExamQuiz(25)}
              className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors shadow-sm cursor-pointer"
            >
              <Award className="w-4 h-4" />
              <span>Simulation CCI / Examen (25 ex.)</span>
            </button>

            {stats.missed > 0 && (
              <button
                onClick={startMissedQuiz}
                className="inline-flex items-center gap-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Corriger mes erreurs ({stats.missed})</span>
              </button>
            )}

            {bookmarkedIds.size > 0 && (
              <button
                onClick={startBookmarkedQuiz}
                className="inline-flex items-center gap-2 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors cursor-pointer"
              >
                <Bookmark className="w-4 h-4 fill-amber-500 text-amber-600" />
                <span>Questions marquées ({bookmarkedIds.size})</span>
              </button>
            )}

            {stats.answered > 0 && !stats.isCycleMastered && (
              <button
                onClick={() => {
                  setGlobalHistory({});
                  setSessionAnswers({});
                }}
                className="ml-auto text-xs text-slate-400 hover:text-slate-600 underline cursor-pointer"
              >
                Réinitialiser le Cycle #{cycleNumber}
              </button>
            )}
          </div>
        </div>

        {/* Grille des 4 Chapitres du cours */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">
              Révision par chapitre du cours (Slides 1 à 55)
            </h3>
            <span className="text-xs text-slate-500">
              Cliquez sur un chapitre pour lancer sa série d’exercices
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CHAPTERS.map((chapter) => {
              const chStats = stats.byChapter[chapter.id] || { total: 0, answered: 0, correct: 0 };
              const chPercent =
                chStats.total > 0 ? Math.round((chStats.correct / chStats.total) * 100) : 0;

              const chQuestions = questionBank.filter((q) => q.chapter === chapter.id);
              const filteredCount = filterQuestionsByFormat(chQuestions).length;
              const qcmInCh = chQuestions.filter((q) => q.type === 'qcm').length;
              const fillInCh = chQuestions.filter((q) => q.type === 'code_fill').length;
              const openInCh = chQuestions.filter((q) => q.type === 'open_text').length;
              const codeInCh = chQuestions.filter((q) => q.type === 'code_challenge').length;

              return (
                <div
                  key={chapter.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-md border ${chapter.badgeBg}`}
                      >
                        {chapter.number}
                      </span>
                      <span className="text-xs font-medium text-slate-500">{chapter.pages}</span>
                    </div>

                    <h4 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-700 transition-colors">
                      {chapter.title}
                    </h4>

                    <p className="text-sm text-slate-600 leading-relaxed mb-3">
                      {chapter.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-1.5 mb-4 text-[11px] font-medium text-slate-500">
                      <span className="bg-slate-100 px-2 py-0.5 rounded">{qcmInCh} QCM</span>
                      <span className="bg-slate-100 px-2 py-0.5 rounded">{fillInCh} à trous</span>
                      <span className="bg-slate-100 px-2 py-0.5 rounded">{openInCh} ouvertes</span>
                      {codeInCh > 0 && (
                        <span className="bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded">
                          {codeInCh} défis code
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-slate-100">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-medium">
                        Maîtrise : {chStats.correct} / {chStats.total}
                      </span>
                      <span className={`font-bold ${chapter.accentText}`}>{chPercent}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full transition-all duration-300 ${chapter.accentBg}`}
                        style={{ width: `${chPercent}%` }}
                      />
                    </div>

                    <button
                      onClick={() => startChapterQuiz(chapter.id)}
                      disabled={filteredCount === 0}
                      className="w-full mt-2 inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-indigo-600 disabled:bg-slate-300 text-white font-semibold py-2.5 px-4 rounded-xl text-sm transition-colors cursor-pointer"
                    >
                      <span>
                        {filteredCount > 0
                          ? `Lancer (${filteredCount} exercice${filteredCount > 1 ? 's' : ''})`
                          : 'Aucun exercice dans ce filtre'}
                      </span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // ==========================================================================
  // VUE : SESSION D'EXERCICES INTERACTIVE
  // ==========================================================================
  const renderQuiz = () => {
    const currentQ = activeQuestions[currentIndex];
    if (!currentQ) return null;

    const chapterMeta = CHAPTERS.find((c) => c.id === currentQ.chapter);
    const isBookmarked = bookmarkedIds.has(currentQ.id);
    const isCorrect = isValidated
      ? sessionAnswers[currentQ.id]?.isCorrect ?? evaluateAnswer(currentQ, selectedOption)
      : false;
    const canValidate = isAnswerComplete(currentQ, selectedOption);

    const formatBadges = {
      qcm: {
        label: 'QCM',
        icon: <CheckSquare className="w-3 h-3" />,
        style: 'bg-slate-100 text-slate-700 border-slate-200'
      },
      code_fill: {
        label: 'Texte / Code à trous',
        icon: <Code2 className="w-3 h-3" />,
        style: 'bg-indigo-100 text-indigo-800 border-indigo-200'
      },
      open_text: {
        label: 'Question / Réponse ouverte',
        icon: <MessageSquareText className="w-3 h-3" />,
        style: 'bg-purple-100 text-purple-800 border-purple-200'
      },
      code_challenge: {
        label: 'Défi Code Java / Terminal',
        icon: <Terminal className="w-3 h-3" />,
        style: 'bg-amber-100 text-amber-800 border-amber-300'
      }
    };
    const badge = formatBadges[currentQ.type] || formatBadges.qcm;

    return (
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        {/* Barre supérieure de navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <button
            onClick={() => setView('dashboard')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Quitter la session</span>
          </button>

          <div className="text-center">
            <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">
              {quizTitle}
            </p>
            <p className="text-sm font-bold text-slate-800">
              Exercice {currentIndex + 1} sur {activeQuestions.length}
            </p>
          </div>

          <button
            onClick={() => toggleBookmark(currentQ.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              isBookmarked
                ? 'bg-amber-50 text-amber-800 border-amber-300'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-500 text-amber-600' : ''}`} />
            <span>{isBookmarked ? 'Marquée' : 'À revoir'}</span>
          </button>
        </div>

        {/* Barre de progression de la session */}
        <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
          <div
            className="bg-indigo-600 h-2 transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / activeQuestions.length) * 100}%` }}
          />
        </div>

        {/* Carte principale de l'exercice */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {chapterMeta && (
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-md border ${chapterMeta.badgeBg}`}>
                  {chapterMeta.number} : {chapterMeta.title}
                </span>
              )}
              <span
                className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-md border ${badge.style}`}
              >
                {badge.icon}
                <span>{badge.label}</span>
              </span>
            </div>

            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                currentQ.difficulty === 'Piège classique'
                  ? 'bg-rose-100 text-rose-800'
                  : currentQ.difficulty === 'Pratique'
                  ? 'bg-amber-100 text-amber-800'
                  : currentQ.difficulty === 'Intermédiaire'
                  ? 'bg-indigo-100 text-indigo-800'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              {currentQ.difficulty}
            </span>
          </div>

          <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
            {currentQ.question}
          </h2>

          {/* Code contextuel éventuel */}
          {currentQ.code && (
            <div className="bg-slate-900 text-slate-100 rounded-xl p-4 overflow-x-auto border border-slate-800 shadow-inner">
              <div className="flex items-center gap-2 text-xs text-slate-400 pb-2 mb-2 border-b border-slate-800">
                <FileCode2 className="w-3.5 h-3.5 text-amber-400" />
                <span>Extrait Java / Terminal</span>
              </div>
              <pre className="font-mono text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">
                {currentQ.code}
              </pre>
            </div>
          )}

          {/* Zone de réponse selon le format */}
          {currentQ.type === 'qcm' && (
            <div className="space-y-3">
              {currentQ.options.map((optionText, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrectOption = idx === currentQ.correctIndex;

                let buttonStyle = 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50 text-slate-800';
                let badgeStyle = 'bg-slate-100 text-slate-600';

                if (!isValidated && isSelected) {
                  buttonStyle = 'border-indigo-600 bg-indigo-50/70 text-indigo-950 ring-1 ring-indigo-600';
                  badgeStyle = 'bg-indigo-600 text-white';
                } else if (isValidated) {
                  if (isCorrectOption) {
                    buttonStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500';
                    badgeStyle = 'bg-emerald-600 text-white';
                  } else if (isSelected && !isCorrectOption) {
                    buttonStyle = 'border-rose-500 bg-rose-50 text-rose-950 ring-1 ring-rose-500';
                    badgeStyle = 'bg-rose-600 text-white';
                  } else {
                    buttonStyle = 'border-slate-200 opacity-60 text-slate-500';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isValidated}
                    onClick={() => setSelectedOption(idx)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-start gap-3.5 cursor-pointer ${buttonStyle}`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 transition-colors ${badgeStyle}`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-sm sm:text-base font-medium leading-relaxed flex-1 font-sans">
                      {optionText}
                    </span>
                    {isValidated && isCorrectOption && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    )}
                    {isValidated && isSelected && !isCorrectOption && (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {currentQ.type === 'code_fill' && renderCodeFillEditor(currentQ)}
          {currentQ.type === 'open_text' && renderOpenTextEditor(currentQ)}
          {currentQ.type === 'code_challenge' && renderCodeChallengeEditor(currentQ)}

          {/* Explication pédagogique détaillée après validation */}
          {isValidated && (
            <div
              className={`rounded-xl p-5 border space-y-3 ${
                isCorrect ? 'bg-emerald-50/80 border-emerald-200' : 'bg-rose-50/80 border-rose-200'
              }`}
            >
              <div className="flex items-center gap-2">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span className="font-bold text-emerald-900">
                      {currentQ.type === 'code_challenge'
                        ? 'Compilation et exécution réussies !'
                        : 'Excellente réponse !'}
                    </span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-5 h-5 text-rose-600" />
                    <span className="font-bold text-rose-900">
                      {currentQ.type === 'qcm'
                        ? `Point d’attention — La bonne réponse était l’option ${String.fromCharCode(
                            65 + currentQ.correctIndex
                          )}`
                        : 'Point d’attention — Vérifiez les éléments attendus'}
                    </span>
                  </>
                )}
              </div>

              <p className="text-sm text-slate-800 leading-relaxed">{currentQ.explanation}</p>

              <div className="bg-white/90 rounded-lg p-3 border border-slate-200/80 flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <p className="text-xs font-semibold text-slate-800">
                  À retenir pour l’examen :{' '}
                  <span className="font-normal text-slate-700">{currentQ.takeaway}</span>
                </p>
              </div>
            </div>
          )}

          {/* Boutons d'action */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
            <button
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Précédent</span>
            </button>

            {!isValidated ? (
              <button
                onClick={handleValidate}
                disabled={!canValidate}
                className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors shadow-sm cursor-pointer"
              >
                {currentQ.type === 'code_challenge' ? (
                  <>
                    <Terminal className="w-4 h-4" />
                    <span>Compiler & Exécuter (Simulateur JDK)</span>
                  </>
                ) : (
                  <span>Valider ma réponse</span>
                )}
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-indigo-600 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors shadow-sm cursor-pointer"
              >
                <span>
                  {currentIndex < activeQuestions.length - 1 ? 'Exercice suivant' : 'Voir le bilan'}
                </span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  // ==========================================================================
  // VUE : BILAN DE FIN DE SESSION (SUMMARY)
  // ==========================================================================
  const renderSummary = () => {
    const total = activeQuestions.length;
    const score = activeQuestions.filter((q) => sessionAnswers[q.id]?.isCorrect).length;
    const percentage = Math.round((score / total) * 100);
    const noteSur20 = ((score / total) * 20).toFixed(1);
    const missedInSession = activeQuestions.filter((q) => !sessionAnswers[q.id]?.isCorrect);

    return (
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        {stats.isCycleMastered && (
          <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-2xl p-6 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Trophy className="w-8 h-8 text-amber-300 shrink-0" />
              <div>
                <h3 className="font-bold text-lg">
                  Cycle #{cycleNumber} complété à 100 % ({stats.total}/{stats.total}) !
                </h3>
                <p className="text-emerald-100 text-xs sm:text-sm">
                  Vous pouvez lancer le Cycle #{cycleNumber + 1} avec 50 nouveaux exercices inédits.
                </p>
              </div>
            </div>
            <button
              onClick={handleStartNextCycle}
              className="shrink-0 bg-white text-emerald-900 hover:bg-emerald-50 font-bold px-4 py-2.5 rounded-xl text-sm shadow transition-all flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 text-emerald-600" />
              <span>Cycle #{cycleNumber + 1}</span>
            </button>
          </div>
        )}

        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4 shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
            <Award className="w-9 h-9" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">Bilan de la session</h2>
          <p className="text-slate-600 text-sm">{quizTitle}</p>

          <div className="flex justify-center items-baseline gap-2 py-2">
            <span className="text-5xl font-black text-indigo-600">{score}</span>
            <span className="text-xl font-bold text-slate-400">/ {total}</span>
            <span className="ml-2 text-sm font-bold px-3 py-1 rounded-full bg-indigo-50 text-indigo-700">
              {percentage}% • Note estimée : {noteSur20}/20
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-4">
            <button
              onClick={() => setView('dashboard')}
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              Retour au tableau de bord
            </button>

            {missedInSession.length > 0 && (
              <button
                onClick={() =>
                  startQuiz(missedInSession, `Correction des ${missedInSession.length} erreurs`)
                }
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Rejouer mes erreurs ({missedInSession.length})</span>
              </button>
            )}
          </div>
        </div>

        {/* Revue détaillée */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900">Détail des corrections</h3>
          {activeQuestions.map((q, idx) => {
            const ans = sessionAnswers[q.id];
            const ok = ans?.isCorrect;
            return (
              <div
                key={q.id}
                className={`bg-white rounded-xl border p-5 space-y-2.5 ${
                  ok ? 'border-emerald-200' : 'border-rose-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {ok ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                    )}
                    <span className="text-xs font-bold uppercase text-slate-400">
                      {q.chapter} • Ex. {idx + 1}
                    </span>
                  </div>
                  <button
                    onClick={() => toggleBookmark(q.id)}
                    className="text-xs text-slate-500 hover:text-amber-600 flex items-center gap-1 cursor-pointer"
                  >
                    <Bookmark
                      className={`w-3.5 h-3.5 ${
                        bookmarkedIds.has(q.id) ? 'fill-amber-500 text-amber-600' : ''
                      }`}
                    />
                    <span>{bookmarkedIds.has(q.id) ? 'Marquée' : 'À revoir'}</span>
                  </button>
                </div>

                <p className="font-semibold text-slate-900 text-sm sm:text-base">{q.question}</p>

                {q.type === 'qcm' && (
                  <div className="text-xs sm:text-sm space-y-1 pt-1">
                    {!ok && ans && (
                      <p className="text-rose-700">
                        <strong>Votre choix :</strong> {q.options[ans.userAnswer]}
                      </p>
                    )}
                    <p className="text-emerald-700">
                      <strong>Bonne réponse :</strong> {q.options[q.correctIndex]}
                    </p>
                  </div>
                )}

                {q.type === 'code_fill' && (
                  <p className="text-xs sm:text-sm text-emerald-700">
                    <strong>Valeurs attendues :</strong>{' '}
                    {q.blanks.map((b, bIdx) => `#${bIdx + 1} ${b.options[b.correctIndex]}`).join(' | ')}
                  </p>
                )}

                {q.type === 'open_text' && (
                  <p className="text-xs sm:text-sm text-indigo-900 bg-indigo-50/60 p-2.5 rounded-lg">
                    <strong>Réponse modèle :</strong> {q.modelAnswer}
                  </p>
                )}

                {q.type === 'code_challenge' && (
                  <pre className="text-xs font-mono bg-slate-900 text-emerald-300 p-3 rounded-lg overflow-x-auto">
                    {q.sampleSolution}
                  </pre>
                )}

                <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100">
                  {q.explanation}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // ==========================================================================
  // VUE : FICHE DE SYNTHÈSE INTÉGRALE DU COURS (MEMO)
  // ==========================================================================
  const renderMemo = () => (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">
            Synthèse Complète — Cours 1 & 2 (Java : langage et plateforme)
          </h2>
          <p className="text-sm text-slate-600">
            L3 MIAGE Université Paris-Saclay • Tous les repères essentiels des 55 slides
          </p>
        </div>
        <button
          onClick={() => setView('dashboard')}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          Retour aux exercices
        </button>
      </div>

      {/* Bloc 1 : Vocabulaire & Composants */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-sm">
        <div className="flex items-center gap-2 text-indigo-700">
          <Cpu className="w-5 h-5" />
          <h3 className="text-lg font-bold">1. Vocabulaire Java, Évaluation & Composants du JDK</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-1">
            <p className="font-bold text-indigo-950">Formule de notation L3 MIAGE</p>
            <p className="font-mono text-xs bg-white p-2 rounded border border-indigo-200 text-indigo-900">
              Note finale = 0,60 × Examen + 0,40 × CCI (Quiz + TP)
            </p>
            <p className="text-xs text-slate-600 pt-1">
              Repère syntaxique du cours : <strong>Java 21 (Java SE)</strong>.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1">
            <p className="font-bold text-amber-950">JDK vs JRE vs JVM</p>
            <ul className="text-xs text-slate-700 space-y-1 list-disc list-inside">
              <li>
                <strong>JDK :</strong> Outils de développement (<code>javac</code>, <code>jar</code>, <code>javap</code>, <code>javadoc</code>) + Environnement d’exécution.
              </li>
              <li>
                <strong>JVM :</strong> Charge, vérifie et exécute le bytecode <code>.class</code> (spécifique à chaque OS).
              </li>
              <li>
                <strong>JRE (historique) :</strong> JVM + bibliothèques standard (sans compilateur).
              </li>
            </ul>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
                <th className="p-3 font-bold">Outil / Terme</th>
                <th className="p-3 font-bold">Rôle précis</th>
                <th className="p-3 font-bold">Exemple / Commande</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3 font-mono font-bold text-indigo-700">javac</td>
                <td className="p-3">Compile le code source <code>.java</code> en bytecode <code>.class</code></td>
                <td className="p-3 font-mono text-xs">javac Bonjour.java</td>
              </tr>
              <tr>
                <td className="p-3 font-mono font-bold text-indigo-700">java</td>
                <td className="p-3">Lance la JVM et appelle <code>main</code> sur le nom de classe</td>
                <td className="p-3 font-mono text-xs">java Bonjour (SANS .class !)</td>
              </tr>
              <tr>
                <td className="p-3 font-mono font-bold text-indigo-700">javap -c</td>
                <td className="p-3">Désassemble une classe compilée pour observer le bytecode</td>
                <td className="p-3 font-mono text-xs">javap -c Bonjour</td>
              </tr>
              <tr>
                <td className="p-3 font-mono font-bold text-indigo-700">jar / javadoc</td>
                <td className="p-3">Archive les <code>.class</code> / Génère la documentation des API</td>
                <td className="p-3 font-mono text-xs">jar cf app.jar ...</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Bloc 2 : Compilation séparée, Packages & Classpath */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-sm">
        <div className="flex items-center gap-2 text-emerald-700">
          <FolderTree className="w-5 h-5" />
          <h3 className="text-lg font-bold">2. Packages, Compilation séparée (-d) & Classpath (-cp)</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-2">
            <p className="text-amber-400 font-bold text-xs uppercase">Projet avec package miage</p>
            <pre className="font-mono text-xs leading-relaxed text-emerald-300">
{`// Fichier : src/miage/Bonjour.java
package miage;
public class Bonjour {
    public static void main(String[] args) {
        System.out.println("Bonjour MIAGE !");
    }
}`}
            </pre>
            <div className="pt-2 border-t border-slate-800 font-mono text-xs space-y-1 text-slate-300">
              <p className="text-slate-400"># Compiler vers out/miage/Bonjour.class :</p>
              <p className="text-white">javac -d out src/miage/Bonjour.java</p>
              <p className="text-slate-400"># Lancer depuis la racine (cp = out) :</p>
              <p className="text-white">java -cp out miage.Bonjour</p>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3">
            <p className="font-bold text-slate-900">Règles d’or du Classpath & des JAR</p>
            <ul className="text-xs text-slate-700 space-y-2 list-disc list-inside">
              <li>
                <strong>PATH vs classpath :</strong> <code>PATH</code> localise les exécutables système (<code>javac</code>, <code>java</code>) ; <code>classpath</code> (<code>-cp</code>) localise les racines de <code>.class</code> et archives <code>.jar</code>.
              </li>
              <li>
                <strong>Séparateur Linux / macOS :</strong> deux-points <code>:</code>
                <br />
                <code className="text-indigo-700">java -cp "out:lib/outils.jar" miage.Bonjour</code>
              </li>
              <li>
                <strong>Séparateur Windows :</strong> point-virgule <code>;</code>
                <br />
                <code className="text-indigo-700">java -cp "out;lib/outils.jar" miage.Bonjour</code>
              </li>
              <li>
                <strong>Packages standard :</strong> <code>java.lang</code> (implicite : String, Math), <code>java.util</code> (ArrayList, Arrays), <code>java.time</code> (LocalDate), <code>java.nio.file</code> (Path, Files).
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Bloc 3 : Diagnostic des erreurs */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-sm">
        <div className="flex items-center gap-2 text-rose-700">
          <AlertTriangle className="w-5 h-5" />
          <h3 className="text-lg font-bold">3. Diagnostic des erreurs courantes (Slides 24 & 45)</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 space-y-1.5">
            <p className="font-mono font-bold text-rose-900">Could not find or load main class</p>
            <p className="text-slate-700">
              Le nom qualifié de la classe principale ou le répertoire racine <code>-cp</code> est incorrect (ex. <code>java Bonjour.class</code> ou <code>-cp out/miage</code>).
            </p>
          </div>
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5">
            <p className="font-mono font-bold text-amber-900">NoClassDefFoundError</p>
            <p className="text-slate-700">
              Une classe secondaire nécessaire pendant l’exécution (ex. issue d’un <code>.jar</code> externe oublié au lancement) est introuvable ou son initialisation statique a échoué.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 space-y-1.5">
            <p className="font-mono font-bold text-indigo-900">UnsupportedClassVersionError</p>
            <p className="text-slate-700">
              La JVM d’exécution est plus ancienne que le compilateur utilisé. Corriger en utilisant une JVM à jour ou <code>javac --release 21</code>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );

  // ==========================================================================
  // RENDU GLOBAL
  // ==========================================================================
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-sans">
      {renderHeader()}

      <main className="flex-1">
        {view === 'dashboard' && renderDashboard()}
        {view === 'quiz' && renderQuiz()}
        {view === 'summary' && renderSummary()}
        {view === 'memo' && renderMemo()}
      </main>

      <footer className="bg-white border-t border-slate-200 py-5 mt-12">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            Plateforme de révision interactive — Programmation Orientée Objet (L3 MIAGE Paris-Saclay)
          </span>
          <span>
            Cycle #{cycleNumber} • 50 exercices (24 QCM • 12 à trous • 8 ouvertes • 6 défis code)
          </span>
        </div>
      </footer>
    </div>
  );
}