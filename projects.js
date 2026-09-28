window.PROJECTS = {
  'P1ck4x3': {
    category: 'iOS personalization', summary: 'A one-stop iPhone personalization toolbox for compatible devices.',
    lead: 'P1ck4x3 brings a wide range of iPhone appearance controls into one app, from wallpapers and passcode themes to Dynamic Island and Dock lighting.',
    does: ['Ultrator opens focused editors for Home Screen, Dock, Lock Screen, Dynamic Island, Wallet, Status Bar, and notifications.', 'Aura Studio applies separately verified lighting to the Dynamic Island and Dock. Island and Dock galleries add static or live artwork.', 'Styles, Cards, and Passcode tools preview and apply compatible themes, with backups and restoration paths where supported.', 'Guardian checks and compatibility gates keep experimental system changes explicit; some effects are temporary and device specific.'],
    work: ['Built the P1ck4x3 identity and continued the Eagle/Lara based app.', 'Added the Ultrator area editor, Lock Screen accents, and Control Center accents, then improved how those controls acquire SpringBoard.', 'Added Laboratory tools and a tagged build workflow that publishes unsigned IPA releases.'],
    note: 'Based on Eagle and Lara. Experimental iOS system software; the repository lists supported devices and current limits.',
    accent: '#9aebff', glow: '#4d43b7', style: 'aurora', mark: 'P1'
  },
  'Infern0': {
    category: 'iOS tweak runner', summary: 'A tweak runner and system toolbox that continues Cyanide.',
    lead: 'Infern0 organizes iOS tweaks, direct utilities, settings, and diagnostic activity in one sideloaded app.',
    does: ['The Packages area browses, configures, queues, applies, refreshes, and removes supported tweaks and sources.', 'Tools provide direct utilities, while Activity records what the app attempted and the result.', 'The catalog covers Home Screen, status bar, notifications, themes, wallpapers, and selected system tools.', 'Experimental controls and package warnings distinguish session changes from persistent file edits.'],
    work: ['Reworked the app into Home, Packages, Tools, Activity, and Settings areas for the 4.0 prerelease.', 'Added and refined packages including FloatingDock XVI Lite and Macaron Lite, and organized multiple interface styles.', 'Worked on Lara integration, file access, safety checks, and cleanup of duplicate or broken paths.'],
    note: 'A continuation of Cyanide with credited work from the wider iOS tweak community. The repository documents compatibility and restoration guidance.',
    accent: '#ff8a5b', glow: '#8e272d', style: 'ember', mark: 'IN'
  },
  'LeviLaunchios': {
    category: 'Minecraft on iOS', summary: 'An experimental iOS port of a Minecraft Bedrock launcher.',
    lead: 'LeviLaunchios explores how a launcher and mod controls could work around Minecraft Bedrock on iOS.',
    does: ['A Minecraft styled in-game menu exposes mod controls and an overlay entry point.', 'Recent commits add toggles for built-in FPS Counter, Zoom, and Snaplook mods.', 'Native hooks and a Swift bridge work together to present the menu inside the game, with crash diagnostics written to a file.'],
    work: ['Built iOS specific menu screens and changed the floating control into a fixed Minecraft styled button.', 'Connected the native injection and UI bridge, with fallbacks for finding the game view and presenting the menu.', 'Added built-in mod toggles and worked through iOS SDK and authentication compile issues.'],
    note: 'This is a fork. Its README still describes the Android upstream project; the iOS work is visible in this fork’s commits.',
    accent: '#b6df75', glow: '#314e22', style: 'block', mark: 'LL'
  },
  'Bluestone-MCBE-Add-on': {
    category: 'Minecraft Bedrock add-on', summary: 'A blue energy and logic system for Minecraft Bedrock.',
    lead: 'Bluestone is a separate power network inspired by redstone, with its own blocks, gates, visuals, and a reusable behavior API.',
    does: ['Dust, a source, a lamp, connectors, diodes, splitters, and seven logic gates build the basic network.', 'The API behavior pack runs the energy graph and lets other add-ons register compatible blocks through a script event.', 'A logic behavior pack and resource pack supply the blocks and textures. Recent work also explores machines, conveyors, hoppers, and recipes.'],
    work: ['Built out the Bluestone behavior and logic packs, including connectivity visuals and power rules.', 'Added machine, conveyor, hopper, ore, and recipe work through a series of commits.', 'Created animated and recolored block textures in a blue and teal palette.'],
    note: 'The README documents the core power system. Machine and conveyor changes are visible in later commits and may still be evolving.',
    accent: '#67d9ff', glow: '#005795', style: 'circuit', mark: 'BL'
  },
  'minecraft-ios-mod': {
    category: 'Minecraft on iOS', summary: 'Native code experiments for Minecraft mod integration on iOS.',
    lead: 'A C++ and Objective-C project exploring native hooks and build tooling for Minecraft on iOS.',
    does: ['The repository includes native source, CMake configuration, scripts, and a build workflow.', 'Its commit history shows work on hook initialization, image loading support, and dynamic library output.'],
    work: ['Worked through iOS build issues involving Mach headers, linker symbols, cache controls, and image callbacks.', 'Adjusted the workflow and verification path for the produced dynamic library.'],
    note: 'There is no README yet, so this page describes the files and public commit history rather than claiming a finished release.',
    accent: '#98e174', glow: '#345849', style: 'pixel', mark: 'MC'
  },
  'cyanide-repo': {
    category: 'iOS tweak collection', summary: 'A small JavaScript tweak feed for Cyanide.',
    lead: 'This repository collects tweak scripts and a feed manifest for Cyanide.',
    does: ['Includes IconShake, StatusBarCleaner, SystemColors, and a Today View toggle script.', 'A tweaks.json file groups the available scripts for the feed.'],
    work: ['Assembled the feed files and uploaded the scripts.', 'Added IconShake and expanded the collection.'],
    note: 'The public README is brief; the available scripts are the clearest description of this repo.',
    accent: '#eaa4e8', glow: '#5b2a58', style: 'waves', mark: 'CY'
  },
  'A-cyanide-JS-repo': {
    category: 'iOS tweak collection', summary: 'A starter repository for Cyanide JavaScript tweaks.',
    lead: 'A small repository introduced as a place for iOS tweaks that use Cyanide.',
    does: ['The README states the intended focus: JavaScript tweaks for Cyanide.', 'The repository currently has little public documentation beyond that introduction.'],
    work: ['Created the repository and its initial README.'],
    note: 'This is an early stage repo; specific tweak behavior is not documented here yet.',
    accent: '#f2b77d', glow: '#68424b', style: 'waves', mark: 'JS'
  },
  'Plumbum': {
    category: 'iOS customization', summary: 'An experimental iOS customization toolbox.',
    lead: 'Plumbum explores iOS customization tools built around the DarkSword kernel foundation.',
    does: ['The repository describes an iOS/iPadOS customization toolbox and includes Xcode build automation.', 'Its README flags current features as broken, so it should be read as an experiment rather than a ready-to-use utility.'],
    work: ['Worked on the fork and edited its Axon Lite implementation.', 'Iterated on build and tweak code in the public commit history.'],
    note: 'Forked project. The repository’s own README says features are currently broken.',
    accent: '#d1b2ff', glow: '#49396b', style: 'aurora', mark: 'PL'
  },
  'misakaReborn': {
    category: 'iOS customization', summary: 'A fork of an iOS customization app.',
    lead: 'This fork preserves an iOS customization codebase with an Xcode project and IPA build script.',
    does: ['The repository contains the app project, entitlements, build script, and a short respring note.', 'Its public documentation does not currently describe a fuller feature set.'],
    work: ['Forked the project for experimentation; no separate project-specific changes are documented under this account.'],
    note: 'Credits and full behavior should be checked in the upstream project before attributing features to this fork.',
    accent: '#ffbdc6', glow: '#683f61', style: 'minimal', mark: 'MR'
  },
  'CVE-2026-20687-AppleJPEGDriver-UAF': {
    category: 'Security research fork', summary: 'A fork documenting an AppleJPEGDriver kernel issue.',
    lead: 'A research repository about the AppleJPEGDriver startDecoder use-after-free issue and its impact.',
    does: ['The README records the issue, affected component, and a demonstration app.', 'It links to the Apple advisory and credits the original research author.'],
    work: ['Forked the public research repository; no separate authored commits are visible under this account.'],
    note: 'Original research is credited to Johnny Franks in the README. This page does not claim discovery or authorship of the vulnerability.',
    accent: '#ffcc67', glow: '#68542b', style: 'terminal', mark: '87'
  },
  'Stikjit_Sidestore_Repo': {
    category: 'SideStore source', summary: 'A small source repository with Stickjit manifest files.',
    lead: 'A pair of JSON source files for Stickjit and a related SideStore listing.',
    does: ['Holds Stickjit.json and Sikjit_Repo.json manifests for the source.'],
    work: ['Created the two source manifest files in the public commit history.'],
    note: 'The repository has no README, so its published files define the scope described here.',
    accent: '#7ee4da', glow: '#1d625f', style: 'stripes', mark: 'ST'
  },
  'Stickjit-repo-sidestore-unofficial-': {
    category: 'SideStore source', summary: 'An unofficial Stickjit source manifest.',
    lead: 'A compact repository containing an unofficial Stickjit source JSON file.',
    does: ['Hosts one JSON source manifest.'],
    work: ['Uploaded the source file.'],
    note: 'No README or additional project explanation is published in this repository.',
    accent: '#9fd7fa', glow: '#2e4a71', style: 'stripes', mark: 'SU'
  },
  'Stickjit-': {
    category: 'Early repository', summary: 'A repository reserved for a Stickjit project.',
    lead: 'This public repository currently has no files or README.',
    does: ['No software or documentation has been published in this repository yet.'],
    work: ['Created the repository.'],
    note: 'This page will be ready to expand when project files appear on GitHub.',
    accent: '#d1e9aa', glow: '#43573c', style: 'minimal', mark: 'S'
  },
  'uhh': {
    category: 'Toolkit source', summary: 'A small repository containing an iDevice toolkit JSON file.',
    lead: 'A lightweight place for an iDevice toolkit manifest.',
    does: ['The repository currently contains a single iDevice toolkit JSON file.'],
    work: ['Uploaded the toolkit file.'],
    note: 'There is no README or published feature guide for this repository yet.',
    accent: '#ffcfab', glow: '#644c43', style: 'terminal', mark: 'UH'
  },
  'shehehehhd': {
    category: 'JSON source', summary: 'A small repository containing an unofficial JSON source file.',
    lead: 'A single-file repository for an unofficial JSON source.',
    does: ['Holds the file writetosymlinked unofficial .json.'],
    work: ['Uploaded the JSON file and later removed an IPA file from the repo.'],
    note: 'No README explains the source or its use yet.',
    accent: '#cdb5ff', glow: '#514463', style: 'terminal', mark: 'SH'
  }
};
