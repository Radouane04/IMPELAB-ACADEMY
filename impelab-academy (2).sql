-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : ven. 12 sep. 2025 à 01:36
-- Version du serveur : 10.4.32-MariaDB
-- Version de PHP : 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `impelab-academy`
--

-- --------------------------------------------------------

--
-- Structure de la table `administrateurs`
--

CREATE TABLE `administrateurs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `nom` varchar(255) NOT NULL,
  `prenom` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `motDePasse` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `administrateurs`
--

INSERT INTO `administrateurs` (`id`, `nom`, `prenom`, `email`, `motDePasse`, `created_at`, `updated_at`) VALUES
(1, 'Radouane', 'Bouradouan', 'Radouane@gmail.com', '$2y$10$/mfCIczQlAKH.y35JTRtnuDx2EYNFQzS1fFFaSTBoiD/.tBdiBmjG', NULL, NULL),
(2, 'Admin', 'Super', 'impelab@gmail.com', '$2y$10$4eTpP8G8ayJKINioUmfWg.AC2nVDOR7fq8CaJ9jnZWQ6dnBqOIfyO', '2025-07-10 14:29:01', '2025-07-10 14:29:01');

-- --------------------------------------------------------

--
-- Structure de la table `candidature_emplois`
--

CREATE TABLE `candidature_emplois` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `nom` varchar(255) NOT NULL,
  `prenom` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `telephone` varchar(255) DEFAULT NULL,
  `offreEmploi_id` bigint(20) UNSIGNED NOT NULL,
  `dateCandidature` date NOT NULL DEFAULT '2025-07-10',
  `cv` varchar(255) DEFAULT NULL,
  `lettreMotivation` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `candidature_emplois`
--

INSERT INTO `candidature_emplois` (`id`, `nom`, `prenom`, `email`, `telephone`, `offreEmploi_id`, `dateCandidature`, `cv`, `lettreMotivation`, `created_at`, `updated_at`) VALUES
(4, 'Ahmed', 'BOURADOUAN', 'admin@bibliotheque.com', '0662460470', 2, '2025-07-16', 'cv/eMoWwx0CFZRo8iiBGi5gF0ECqToitC1VLfP3YGw2.pdf', 'lettres/NOnsDwGeqSMZbhkF0QueyJsXxa7uVtxu1rEJpuDJ.pdf', '2025-07-16 10:30:29', '2025-07-16 12:18:27');

-- --------------------------------------------------------

--
-- Structure de la table `candidature_stages`
--

CREATE TABLE `candidature_stages` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `stage_id` bigint(20) UNSIGNED DEFAULT NULL,
  `nom` varchar(255) NOT NULL,
  `prenom` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `telephone` varchar(255) DEFAULT NULL,
  `dateCandidature` date NOT NULL DEFAULT '2025-07-10',
  `cv` varchar(255) DEFAULT NULL,
  `lettreMotivation` varchar(255) DEFAULT NULL,
  `type` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `candidature_stages`
--

INSERT INTO `candidature_stages` (`id`, `stage_id`, `nom`, `prenom`, `email`, `telephone`, `dateCandidature`, `cv`, `lettreMotivation`, `type`, `created_at`, `updated_at`) VALUES
(6, 1, 'RADOUANE', 'bouradouan', 'admin@bibliotheque.com', '0662460470', '2025-07-16', 'cv/bTRGONg3IIqfz1hbj1IRF4doj3kUH3HSyduErN1w.pdf', 'lettres/kw5dYYzds69faMXZgXPbKotb9UkY9YeKQz9aK9Z9.pdf', 'stage pfe', '2025-07-16 13:28:31', '2025-07-16 13:28:31');

-- --------------------------------------------------------

--
-- Structure de la table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `formations`
--

CREATE TABLE `formations` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `intitule` varchar(255) NOT NULL,
  `objectifs` text DEFAULT NULL,
  `contenu` text DEFAULT NULL,
  `duree` varchar(255) DEFAULT NULL,
  `prerequis` text DEFAULT NULL,
  `format` varchar(255) DEFAULT NULL,
  `publicCible` varchar(255) DEFAULT NULL,
  `prix` double(8,2) DEFAULT NULL,
  `dateDebut` date DEFAULT NULL,
  `dateFin` date DEFAULT NULL,
  `placesDisponibles` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `formateur` varchar(255) DEFAULT NULL,
  `presentation_formateur` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `formations`
--

INSERT INTO `formations` (`id`, `intitule`, `objectifs`, `contenu`, `duree`, `prerequis`, `format`, `publicCible`, `prix`, `dateDebut`, `dateFin`, `placesDisponibles`, `created_at`, `updated_at`, `formateur`, `presentation_formateur`) VALUES
(1, 'Formation Laravel Avancé', 'Approfondir les notions avancées de Laravel', 'Middlewares, Events, Notifications', '2 semaines', 'Laravel niveau débutant', 'Présentiel', 'Développeurs web', 2500.00, '2025-07-20', '2025-08-20', 20, '2025-07-11 21:11:17', '2025-07-14 13:52:35', 'MR OUTMAN', 'INGENIEUR '),
(3, 'Formation REACT Avancé', 'metrisé React', 'TEST', '2 mois', 'java script', 'Présentiel', 'TOUT LES DEVELOPER', 2000.00, '2025-07-10', '2025-07-23', 15, '2025-07-14 13:55:17', '2025-07-14 13:55:17', 'MR RADOUANE', 'DOCTORANT');

-- --------------------------------------------------------

--
-- Structure de la table `inscription_formations`
--

CREATE TABLE `inscription_formations` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `formation_id` bigint(20) UNSIGNED NOT NULL,
  `nom` varchar(255) NOT NULL,
  `prenom` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `telephone` varchar(255) DEFAULT NULL,
  `dateInscription` date NOT NULL DEFAULT '2025-07-10',
  `statut` varchar(255) NOT NULL DEFAULT 'en attente',
  `commentaire` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `inscription_formations`
--

INSERT INTO `inscription_formations` (`id`, `formation_id`, `nom`, `prenom`, `email`, `telephone`, `dateInscription`, `statut`, `commentaire`, `created_at`, `updated_at`) VALUES
(5, 3, 'RADOUANE', 'BOURADOUAN', 'admin@bibliotheque.com', '0662460470', '2025-07-15', 'annulée', NULL, '2025-07-15 10:03:17', '2025-07-15 10:04:38'),
(6, 3, 'MEHDI', 'bouradouan', 'pierre.durand@email.com', '0662460470', '2025-07-15', 'en attente du paiement', 'TEST', '2025-07-15 10:13:28', '2025-07-15 10:20:02'),
(7, 1, 'MEHDI', 'bouradouan', 'bouradouan98@gmail.com', '0662460470', '2025-07-16', 'payée', NULL, '2025-07-16 09:59:42', '2025-07-16 09:59:42'),
(8, 3, 'MEHDI', 'chayed', 'admin@bibliotheque.com', '0662460430', '2025-09-11', 'en_attente', 'TEST', '2025-09-11 22:05:20', '2025-09-11 22:05:20');

-- --------------------------------------------------------

--
-- Structure de la table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '2014_10_12_000000_create_users_table', 1),
(2, '2014_10_12_100000_create_password_reset_tokens_table', 1),
(3, '2019_08_19_000000_create_failed_jobs_table', 1),
(4, '2019_12_14_000001_create_personal_access_tokens_table', 1),
(5, '2025_07_09_102940_create_offre_emplois_table', 1),
(6, '2025_07_09_102954_create_stages_table', 1),
(7, '2025_07_09_103013_create_formations_table', 1),
(8, '2025_07_09_103030_create_administrateurs_table', 1),
(9, '2025_07_09_103045_create_candidature_emplois_table', 1),
(10, '2025_07_09_103110_create_candidature_stages_table', 1),
(11, '2025_07_09_103119_create_inscription_formations_table', 1);

-- --------------------------------------------------------

--
-- Structure de la table `offre_emplois`
--

CREATE TABLE `offre_emplois` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `titre` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `typeContrat` varchar(255) DEFAULT NULL,
  `salaire` varchar(255) DEFAULT NULL,
  `lieu` varchar(255) DEFAULT NULL,
  `dateLimite` date DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `missions` text DEFAULT NULL,
  `profil_recherche` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `offre_emplois`
--

INSERT INTO `offre_emplois` (`id`, `titre`, `description`, `typeContrat`, `salaire`, `lieu`, `dateLimite`, `created_at`, `updated_at`, `missions`, `profil_recherche`) VALUES
(1, 'developer', 'laravel', 'CDI', '1234', 'marrakech', '2025-07-30', NULL, '2025-07-14 14:46:11', 'TEST', 'TEST'),
(2, 'TECHNICIEN LABORATOIRE', '1 ANS EXPERIENCE', 'CDD', '10000', 'Marrakech', '2025-07-16', '2025-07-14 14:47:24', '2025-07-14 14:47:24', 'TEST', 'TEST');

-- --------------------------------------------------------

--
-- Structure de la table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `personal_access_tokens`
--

INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
(1, 'App\\Models\\Administrateur', 1, 'admin-token', 'a6cab274a5a6e60f47aa90cb99498f32208a27cf0a792510e69336c0b4673bb6', '[\"*\"]', '2025-07-11 21:51:45', NULL, '2025-07-11 20:35:08', '2025-07-11 21:51:45'),
(2, 'App\\Models\\Administrateur', 2, 'admin-token', '4ca983bde138a77da40de3b84195282e2e4c3aa5d90a184d445bdbe9a01f8d4f', '[\"*\"]', '2025-07-15 09:25:12', NULL, '2025-07-11 21:52:56', '2025-07-15 09:25:12'),
(3, 'App\\Models\\Administrateur', 1, 'admin-token', '221c4cbec0747109ded77db56bf1d6ebe3916153db41e381bcea7316b5211b54', '[\"*\"]', NULL, NULL, '2025-07-14 11:04:53', '2025-07-14 11:04:53'),
(4, 'App\\Models\\Administrateur', 1, 'admin-token', '34950908d60e6d597781482732c2808b2ebaf8d08b22f7a6b303ac698b79f227', '[\"*\"]', NULL, NULL, '2025-07-14 11:08:36', '2025-07-14 11:08:36'),
(7, 'App\\Models\\Administrateur', 1, 'admin-token', '64082fd743e95e647d7d4b0ad9ebf3758c5401cac4a9edc8afc786e16a192ab3', '[\"*\"]', NULL, NULL, '2025-07-14 12:10:41', '2025-07-14 12:10:41'),
(9, 'App\\Models\\Administrateur', 1, 'admin-token', 'a4b0fafa1329024e10d9bc82ce97d19d7388d49fd3dd7cc18f7d2a2166346f5c', '[\"*\"]', '2025-07-14 13:19:50', NULL, '2025-07-14 13:19:47', '2025-07-14 13:19:50'),
(10, 'App\\Models\\Administrateur', 1, 'admin-token', '39264aad1cff7be94f3fe06c38b15be4e7bb2cfbba397f17cfeeb41fd3c6e828', '[\"*\"]', NULL, NULL, '2025-07-14 13:30:21', '2025-07-14 13:30:21'),
(11, 'App\\Models\\Administrateur', 1, 'admin-token', '58a2482eaac379276b8a7ba162b70c5b3968e111534cd62c81fbfd7bc7671a53', '[\"*\"]', NULL, NULL, '2025-07-14 13:30:23', '2025-07-14 13:30:23'),
(12, 'App\\Models\\Administrateur', 1, 'admin-token', '1366746d50bf6f1ee2b925c234553adb5bed2795a9e8ee61c62f701a43ad98c9', '[\"*\"]', NULL, NULL, '2025-07-14 13:30:23', '2025-07-14 13:30:23'),
(13, 'App\\Models\\Administrateur', 1, 'admin-token', '880272f1bf866b36e37240d9e92edb2a9f01b424830478806902f570de744833', '[\"*\"]', NULL, NULL, '2025-07-14 13:30:23', '2025-07-14 13:30:23'),
(14, 'App\\Models\\Administrateur', 1, 'admin-token', '3dc4e7a9dd7b77f10138ca4405b2688b460bacdba7bafe39f26c9a0faaf7868e', '[\"*\"]', NULL, NULL, '2025-07-14 13:30:23', '2025-07-14 13:30:23'),
(15, 'App\\Models\\Administrateur', 1, 'admin-token', '72257f678dff80797554e70dd6506c89edfce0a61023b1163922d9dad23372c4', '[\"*\"]', NULL, NULL, '2025-07-14 13:30:24', '2025-07-14 13:30:24'),
(16, 'App\\Models\\Administrateur', 1, 'admin-token', '6b3a4057093d3512e8ca14785ee5bae8efb92822a7ee6959c3f9ee8086b71325', '[\"*\"]', NULL, NULL, '2025-07-14 13:30:24', '2025-07-14 13:30:24'),
(17, 'App\\Models\\Administrateur', 1, 'admin-token', '31de6458a6c8c42fd7dd0ecdda724343955da58b4fc427bda9431fb02a0be6e4', '[\"*\"]', NULL, NULL, '2025-07-14 13:30:24', '2025-07-14 13:30:24'),
(18, 'App\\Models\\Administrateur', 1, 'admin-token', 'da61697a0f6394b72d1b5349cbc853b48b983aac71579484665f5ae9bcd4bbef', '[\"*\"]', '2025-07-14 14:09:17', NULL, '2025-07-14 13:30:24', '2025-07-14 14:09:17'),
(19, 'App\\Models\\Administrateur', 1, 'admin-token', '168d3bf379927016c38aa690041817284b2230271809e02b1498cceca08d31df', '[\"*\"]', '2025-07-14 14:37:28', NULL, '2025-07-14 14:16:36', '2025-07-14 14:37:28'),
(20, 'App\\Models\\Administrateur', 1, 'admin-token', 'ef534e3b3b3303a8237c18e2246acfbcab8fa5382c3de9b099b098462ef9a4cc', '[\"*\"]', '2025-07-15 08:12:29', NULL, '2025-07-14 14:38:29', '2025-07-15 08:12:29'),
(21, 'App\\Models\\Administrateur', 1, 'admin-token', '9957aed0a0cc0ff88ad4f102469d05e90b1644663b77dcad163570b18fa07433', '[\"*\"]', NULL, NULL, '2025-07-15 08:24:07', '2025-07-15 08:24:07'),
(22, 'App\\Models\\Administrateur', 1, 'admin-token', '617d059e6189b816c0c0ceed272bc73080283a4266b321ad7919d95e84f1dbdc', '[\"*\"]', '2025-07-15 08:40:20', NULL, '2025-07-15 08:24:08', '2025-07-15 08:40:20'),
(23, 'App\\Models\\Administrateur', 1, 'admin-token', '43f59b3b947fc429361db2ad4e032633cbbc64818e4007b355183941335ea47b', '[\"*\"]', '2025-07-15 10:22:44', NULL, '2025-07-15 09:00:17', '2025-07-15 10:22:44'),
(25, 'App\\Models\\Administrateur', 2, 'admin-token', 'b0aa5d070d9acacda9c0c4ecb20243713223ce7ec1964f6ddc37cce426682dc9', '[\"*\"]', NULL, NULL, '2025-07-15 12:46:00', '2025-07-15 12:46:00'),
(27, 'App\\Models\\Administrateur', 1, 'admin-token', 'db711b40e5bf527c7d697fb92e1aa4707ee403374da91d9c061b6c2ad17f9e45', '[\"*\"]', '2025-07-17 08:07:10', NULL, '2025-07-17 08:06:00', '2025-07-17 08:07:10'),
(28, 'App\\Models\\Administrateur', 1, 'admin-token', 'c004ad5928d82d1366b657397415c338f53029c8a892f46d33b5b98906f63a07', '[\"*\"]', '2025-07-17 08:08:29', NULL, '2025-07-17 08:08:11', '2025-07-17 08:08:29'),
(36, 'App\\Models\\Administrateur', 1, 'admin-token', '63c560cc3514b8c3ec9f2e6d1c202f496d7ec6d53e8ccc8e1051bf1efe23efe5', '[\"*\"]', '2025-07-17 10:09:13', NULL, '2025-07-17 10:09:06', '2025-07-17 10:09:13'),
(38, 'App\\Models\\Administrateur', 1, 'admin-token', '8c2f38fa10b6168002d324ad2f009a024ec96f166fa545bcfd6f22c92b207769', '[\"*\"]', '2025-07-17 10:22:25', NULL, '2025-07-17 10:22:20', '2025-07-17 10:22:25'),
(41, 'App\\Models\\Administrateur', 1, 'admin-token', '4425bb4f21d6f452c0940900d0326822d60971644aee6eea9d4da4884f297204', '[\"*\"]', '2025-07-17 10:56:41', NULL, '2025-07-17 10:56:36', '2025-07-17 10:56:41'),
(42, 'App\\Models\\Administrateur', 1, 'admin-token', '0917a5837e6530c586c3aaba397fd16431e3f73a228d31a9ce17b72f6354b105', '[\"*\"]', '2025-07-17 11:12:00', NULL, '2025-07-17 10:57:32', '2025-07-17 11:12:00'),
(43, 'App\\Models\\Administrateur', 1, 'admin-token', '620f05b5f5173ddb28cb2d325031eac1c9cec76e34941d025047436bc3b6875b', '[\"*\"]', NULL, NULL, '2025-07-17 11:33:25', '2025-07-17 11:33:25'),
(44, 'App\\Models\\Administrateur', 1, 'admin-token', '3267fa021001d520a7dd8ca525486236fa0c6e06cae5f8b4f869424070171110', '[\"*\"]', NULL, NULL, '2025-07-17 11:33:27', '2025-07-17 11:33:27'),
(45, 'App\\Models\\Administrateur', 1, 'admin-token', '795dbe1a516009660807b9eb0c1222b2084bf85aabb32dc6a2e4f7ee46d9387f', '[\"*\"]', NULL, NULL, '2025-07-17 11:33:27', '2025-07-17 11:33:27'),
(46, 'App\\Models\\Administrateur', 1, 'admin-token', '03c9e331ba1260a7f611b2d3bef5a05522ffca274bce0208778072b871eb53a7', '[\"*\"]', NULL, NULL, '2025-07-17 11:39:21', '2025-07-17 11:39:21'),
(47, 'App\\Models\\Administrateur', 1, 'admin-token', '45d88e2df2c99139cc9836b77e2b37bc4d11fbfd24a0fde92765605d1c405544', '[\"*\"]', NULL, NULL, '2025-07-17 11:39:21', '2025-07-17 11:39:21'),
(48, 'App\\Models\\Administrateur', 1, 'admin-token', '2c55b33fff07c8dcdf4a4c918d6880889a0813b113ba200d7e4a70fac16e408c', '[\"*\"]', NULL, NULL, '2025-07-17 11:39:21', '2025-07-17 11:39:21'),
(49, 'App\\Models\\Administrateur', 1, 'admin-token', 'f09f56b53231fc0fc4a43b75a52b1e2a806b24c396f2049e130693d07c61b11e', '[\"*\"]', NULL, NULL, '2025-07-17 11:39:22', '2025-07-17 11:39:22'),
(50, 'App\\Models\\Administrateur', 1, 'admin-token', 'c1cfa84f6a4089517f913ea6b313b97811ef4e108bbee78b701164ed6f7db3b7', '[\"*\"]', NULL, NULL, '2025-07-17 11:39:22', '2025-07-17 11:39:22'),
(51, 'App\\Models\\Administrateur', 1, 'admin-token', '58f7ac8107264fb6425f6c65101ac7743758d696ea93d0f591f34f05dcebd29b', '[\"*\"]', NULL, NULL, '2025-07-17 11:39:22', '2025-07-17 11:39:22'),
(52, 'App\\Models\\Administrateur', 1, 'admin-token', '5db2aa1aa483eec44ed9f353ea04e1e31a01badfabddb8b2f2d485d574f20a36', '[\"*\"]', NULL, NULL, '2025-07-17 11:39:22', '2025-07-17 11:39:22'),
(53, 'App\\Models\\Administrateur', 1, 'admin-token', 'b70229468fbd204309f0af48f32fb07ded00470ca28bc9e9964fcf443dc618f4', '[\"*\"]', '2025-07-17 14:06:10', NULL, '2025-07-17 11:39:23', '2025-07-17 14:06:10');

-- --------------------------------------------------------

--
-- Structure de la table `stages`
--

CREATE TABLE `stages` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `titre` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `dateDebut` date DEFAULT NULL,
  `duree` varchar(255) DEFAULT NULL,
  `lieu` varchar(255) DEFAULT NULL,
  `dateLimite` date DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `typeStage` varchar(255) DEFAULT NULL,
  `missions` text DEFAULT NULL,
  `profil_recherche` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `stages`
--

INSERT INTO `stages` (`id`, `titre`, `description`, `dateDebut`, `duree`, `lieu`, `dateLimite`, `created_at`, `updated_at`, `typeStage`, `missions`, `profil_recherche`) VALUES
(1, 'Developementweb', 'stage pré-embauche', '2025-07-14', '2 mois', 'Marrakech', '2025-07-16', NULL, '2025-09-11 22:32:48', 'Stage PFE', 'test', 'test'),
(3, 'AGRO', 'TEST', '2025-07-22', '2 mois', 'Marrakech', '2025-07-26', '2025-07-14 14:37:28', '2025-09-11 22:33:10', 'Stage PFA', 'test', 'test');

-- --------------------------------------------------------

--
-- Structure de la table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `administrateurs`
--
ALTER TABLE `administrateurs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `administrateurs_email_unique` (`email`);

--
-- Index pour la table `candidature_emplois`
--
ALTER TABLE `candidature_emplois`
  ADD PRIMARY KEY (`id`),
  ADD KEY `candidature_emplois_offreemploi_id_foreign` (`offreEmploi_id`);

--
-- Index pour la table `candidature_stages`
--
ALTER TABLE `candidature_stages`
  ADD PRIMARY KEY (`id`),
  ADD KEY `candidature_stages_stage_id_foreign` (`stage_id`);

--
-- Index pour la table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Index pour la table `formations`
--
ALTER TABLE `formations`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `inscription_formations`
--
ALTER TABLE `inscription_formations`
  ADD PRIMARY KEY (`id`),
  ADD KEY `inscription_formations_formation_id_foreign` (`formation_id`);

--
-- Index pour la table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `offre_emplois`
--
ALTER TABLE `offre_emplois`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Index pour la table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`);

--
-- Index pour la table `stages`
--
ALTER TABLE `stages`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `administrateurs`
--
ALTER TABLE `administrateurs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT pour la table `candidature_emplois`
--
ALTER TABLE `candidature_emplois`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `candidature_stages`
--
ALTER TABLE `candidature_stages`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT pour la table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `formations`
--
ALTER TABLE `formations`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT pour la table `inscription_formations`
--
ALTER TABLE `inscription_formations`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT pour la table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT pour la table `offre_emplois`
--
ALTER TABLE `offre_emplois`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT pour la table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=56;

--
-- AUTO_INCREMENT pour la table `stages`
--
ALTER TABLE `stages`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT pour la table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `candidature_emplois`
--
ALTER TABLE `candidature_emplois`
  ADD CONSTRAINT `candidature_emplois_offreemploi_id_foreign` FOREIGN KEY (`offreEmploi_id`) REFERENCES `offre_emplois` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `candidature_stages`
--
ALTER TABLE `candidature_stages`
  ADD CONSTRAINT `candidature_stages_stage_id_foreign` FOREIGN KEY (`stage_id`) REFERENCES `stages` (`id`) ON DELETE SET NULL;

--
-- Contraintes pour la table `inscription_formations`
--
ALTER TABLE `inscription_formations`
  ADD CONSTRAINT `inscription_formations_formation_id_foreign` FOREIGN KEY (`formation_id`) REFERENCES `formations` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
