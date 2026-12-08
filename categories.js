/*
 * ZYROX CREATIONS — automatic file categorizer
 * ------------------------------------------------------------
 * Maps file extensions (1000+) to professional category names.
 * Used by index.html to organise every file found in the GitHub
 * repository without any manual setup.
 *
 * To add or rename a category, edit the GROUPS object below.
 * Each value is a space-separated list of file extensions
 * (lowercase, no dot).
 */
(function (root) {
 'use strict';

 const FALLBACK_CATEGORY = 'Miscellaneous Files';

 const GROUPS = {

    /* ---------------- Minecraft ---------------- */
 'Minecraft Modpacks': 'mrpack',
 'Minecraft Bedrock Add-Ons': 'mcpack mcaddon mctemplate mcproject',
 'Minecraft Worlds': 'mcworld mca mcr',
 'Minecraft Schematics': 'schematic schem litematic nbt bp3d axiom',
 'Minecraft Mods': 'litemod rift',

    /* ---------------- Apps & installers ---------------- */
 'Android Apps': 'apk aab xapk apks apkm obb',
 'iOS Apps': 'ipa ipsw',
 'macOS Apps & Installers': 'dmg pkg mpkg app',
 'Windows Applications': 'exe msi msix msixbundle appx appxbundle appinstaller scr cpl gadget msp msu mst',
 'Linux Packages': 'deb rpm appimage snap flatpak flatpakref flatpakrepo run ebuild slp pet',
 'Software Plugins & Extensions': 'vsix vsi zxp rbz mxp 8bf 8bi 8be 8bs 8ba 8bc flt jpi hpi addin xll wll gha ghx rhp plugin lrplugin',
 'Browser Extensions': 'crx crx3 xpi safariextz oex bex opx maxthon',

    /* ---------------- Archives & disk images ---------------- */
 'Archives & Compressed Files': 'zip zipx rar 7z tar gz tgz bz2 tbz tbz2 xz txz lz lzma lz4 lzo zst zstd z cab arj ace cpio sit sitx sea lha lzh zoo arc alz br rz sfx gzip bzip2 s7z pea tlz tz xar zz zpaq paq7 paq8 ',
 'Disk Images & Virtual Machines': 'iso img vhd vhdx vmdk vdi qcow qcow2 ova ovf wim esd nrg mdf mds toast cue ccd vfd dsk hdd vbox vmx vmem vmsd vmsn vmxf nvram swm cdi bwt b5t isz uif daa',
 'Firmware & Embedded': 'bin hex rom fw uf2 dfu srec ihx sbn efi ino pde svd elf axf rbf bit mcs jed pof sof svf s19 s28 s37 mot ldr',
 'Libraries & Drivers': 'dll so dylib lib a ocx sys drv bpl vxd ko lo la tlb jnilib node kext',
 'Patches & Diffs': 'patch diff rej ips bps ups xdelta vcdiff ppf aps rup bsdiff delta',
 'Backups & Snapshots': 'bak bkp backup bkf tib tibx rbk gho ghs vbk vib vbm wbcat old orig mbak abk adi abu sqlbak',
 'Checksums & Verification Files': 'md5 sha1 sha224 sha256 sha384 sha512 sfv crc sum sha256sum md5sum minisig par2 par rev blake2 b3 hash checksum cksum ffp st5 sha3',

    /* ---------------- Programming ---------------- */
 'Python Scripts & Packages': 'py pyw pyi pyx pxd pxi pyc pyo pyd pyz pyzw whl egg wsgi',
 'JavaScript & TypeScript': 'js mjs cjs jsx ts tsx cts coffee litcoffee iced vue svelte astro jsm gs ls',
 'Web Development': 'html htm xhtml shtml dhtml css scss sass less styl stylus pcss postcss asp aspx ascx ashx asmx master cfm cfml ejs hbs handlebars mustache pug jade twig liquid njk nunjucks haml slim jinja jinja2 j2 tpl tmpl wasm wat wast webmanifest appcache htc jsp jspx',
 'PHP Scripts': 'php php3 php4 php5 php7 php8 phps phtml phar ctp',
 'Ruby Projects': 'rb rbw rbx gem gemspec rake ru rhtml thor podspec jbuilder erb',
 'Java, Kotlin & Scala': 'java class kt kts ktm scala sc sbt groovy gvy gy gsh gradle clj cljs cljc cljx edn war ear aar jnlp jad jmod jsh fxml mf',
 'C & C++ Source Code': 'c h cpp cc cxx cp hpp hh hxx hp inl ipp tpp txx tcc cu cuh ixx cppm pch gch',
 'C# & .NET Projects': 'cs csx cshtml razor csproj sln vbproj vbx fs fsx fsi fsscript fsproj nupkg snupkg nuspec resx xaml axaml baml cake vbhtml',
 'Go, Rust & Systems Languages': 'go rs rlib zig nim nims nimble cr odin vala vapi hx hxml cabal',
 'Swift & Objective-C': 'swift m mm xib storyboard nib xcconfig entitlements swiftmodule swiftdoc swiftinterface xcscheme mom momd pbxproj',
 'Mobile App Source Code': 'dart smali dex odex vdex oat art aidl',
 'Shell & Automation Scripts': 'sh bash zsh fish ksh csh tcsh dash ash bat cmd ps1 psm1 psd1 ps1xml psc1 vbs vbe wsf wsh wsc applescript scpt scptd workflow ahk au3 awk sed expect tcl tk command',
 'Lua, Perl & Scripting Languages': 'lua luac luau pl pm pod xs perl raku rakumod p6 pl6 moon fnl nut gd gdscript angelscript as wren sqf sqs mel mzscript',
 'Functional & Academic Languages': 'hs lhs ml mli mll mly elm erl hrl ex exs eex heex lisp lsp cl el scm ss sld rkt purs idr agda lean hy sml fun nix dhall re rei prolog pro4 apl',
 'Legacy & Scientific Languages': 'pas pp dpr dfm lpr lfm ada adb ads f f77 f90 f95 f03 f08 for ftn cob cbl cpy bas bi vbp pli rexx rex jcl',
 'Assembly & Object Files': 'asm s nasm masm o',
 'Blockchain & Smart Contracts': 'sol vy cairo move teal fc',
 'Build Systems & Project Files': 'cmake mk mak ninja pri gyp gypi bzl bazel buck dsp dsw vcxproj vcproj vcxitems props targets pyproj xcodeproj',
 'DevOps & Cloud Configuration': 'tf tfvars tfstate hcl bicep nomad jsonnet libsonnet rego sls cfn hclic',

    /* ---------------- Config, data, databases ---------------- */
 'Configuration & Data Files': 'json json5 jsonc yaml yml toml ini cfg conf config properties env envrc plist reg xml xsd xsl xslt dtd rng cnf rc hocon ron kdl lock dat data ',
 'Databases': 'db sqlite sqlite3 db3 s3db sl3 mdb accdb sql dump frm myd myi ibd rdb ldf ndf dbf fdb gdb nsf kexi odb 4db realm lmdb mdbx duckdb shm',
 'Password Vaults': 'kdbx kdb 1pux opvault agilekeychain keychain bwdb psafe3 pwsafe',
 'Datasets & Data Science': 'ipynb rmd rds rdata rda r npy npz hdf5 hdf he5 parquet feather arrow avro orc mat sas7bdat sas7bcat xpt dta por zsav tfrecord jsonl ndjson pkl pickle joblib dill arff libsvm svmlight jl rproj qmd',
 'Machine Learning Models': 'pt pth ckpt safetensors onnx pb tflite mlmodel mlpackage mlmodelc gguf ggml ggjt h5 keras caffemodel prototxt weights engine trt mar nemo llamafile pdparams pdmodel rknn',

    /* ---------------- Documents ---------------- */
 'PDF Documents': 'pdf xps oxps fdf xfdf pdfxml pdx',
 'Word Processing Documents': 'doc docx docm dot dotx dotm odt ott fodt rtf wpd wps wpt pages gdoc abw sxw stw zabw docxf hwp hwpx mcw lwp uot',
 'Spreadsheets': 'xls xlsx xlsm xlsb xltx xltm xlt xlam xla ods ots csv tsv numbers gsheet fods sxc dif slk wk1 wk3 wk4 wks wq1 qpw uos',
 'Presentations': 'ppt pptx pptm pps ppsx ppsm pot potx potm ppam odp otp key keynote gslides sxi sti shw prz',
 'eBooks & Comics': 'epub mobi azw azw1 azw3 azw4 azw8 kfx kf8 fb2 djvu djv cbz cbr cb7 cbt cba lit prc ibooks lrf tpz htmlz txtz snb pmlz oeb',
 'Audiobooks': 'm4b aax aaxc aa',
 'Text & Markdown Documents': 'txt text md markdown mdown mkd mkdn mdx rst adoc asciidoc org textile wiki nfo diz ans utf8',
 'LaTeX & Academic Typesetting': 'tex latex ltx bib bst cls sty dtx ins bbl blg tikz pgf lyx',
 'Help & Reference Files': 'chm hlp hxs hxi man info texi texinfo roff troff nroff',
 'Desktop Publishing': 'indd indb indl indt idml inx qxd qxp qxt pub sla pm6 pm7 p65',
 'Diagrams & Flowcharts': 'vsd vsdx vsdm vss vssx vssm vdx drawio dia mmd puml plantuml pu wsd graphml gv bpmn archimate uml xmi excalidraw tldr dgml',
 'Mind Maps & Study Decks': 'apkg colpkg anki2 anki21 xmind mmap mindnode opml smmx mup',
 'Project Management Files': 'mpp mpt mpx mpd mppx gan planner',
 'Note-Taking Files': 'one onetoc2 onepkg enex nsx notebook',
 'Finance & Accounting Files': 'ofx qfx qif qbw qbb qbo qbx qdf mny gnucash beancount ledger hledger iif',
 'Language & Localization Files': 'po xliff xlf lang l10n strings stringsdict resw resjson arb ftl qm lng locale sdlxliff xlz dic aff dict',
 'Email, Contacts & Calendars': 'eml emlx msg mbox mbx pst ost olm dbx wab oft vcf vcard ics ical icalendar ifb ldif abbu mab tbb',

    /* ---------------- Images & design ---------------- */
 'Images & Photos': 'jpg jpeg jpe jfif jif png apng gif bmp dib webp tif tiff heic heif avif jxl jp2 j2k jpf jpx jpm tga icb vda pcx ppm pgm pbm pnm pam xbm xpm hdr exr pic pict pct wbmp ras sgi rgb bw rle sun pcd mng flif bpg qoi wdp hdp jxr jxs',
 'RAW Camera Photos': 'raw cr2 cr3 crw nef nrw arw srf sr2 orf rw2 raf dng pef srw x3f 3fr fff erf mef mos kdc dcr rwl iiq bay k25 mrw mdc',
 'Vector Graphics': 'svg svgz ai eps epsf epsi cdr cdt cmx emf emz wmf wmz cgm odg sk sk1',
 'Icons & Cursors': 'ico icns cur ani icl',
 'Design Source Files': 'psd psb psdt xcf kra krz ora sai sai2 clip csp mdp afphoto afdesign afpub fig sketch xd pxm pxz procreate aseprite ase lorien',
 'Presets, Brushes & LUTs': 'cube 3dl lut look xmp lrtemplate lrcat dcp icc icm acv atn abr grd pat asl aco act asef ffx mogrt prfpset',
 'Textures & Materials': 'ktx ktx2 basis sbs sbsar mtl dds vtf vmt',
 'Fonts': 'ttf otf woff woff2 eot ttc otc fon fnt pfb pfm afm bdf pcf snf sfd dfont suit pfa pft ufo glif vfb ttx vlw',
 'Themes & Skins': 'theme themepack deskthemepack wsz wal msstyles vsz sgtheme icls vstheme tmtheme colorscheme xccolortheme terminal itermcolors qss kvconfig skin wba',
 'Embroidery & Craft Patterns': 'dst pes exp jef vp3 hus shv vip emb pcs sew',

    /* ---------------- Audio ---------------- */
 'Audio & Music': 'mp3 wav wave flac aac ogg oga opus m4a m4r mp2 wma aiff aif aifc ape alac amr awb mid midi kar rmi mka mpc wv ac3 eac3 dts dtshd au snd ra caf weba spx tta tak ofr ofs gsm voc 8svx w64 rf64 bwf ircam sds',
 'Chiptune & Tracker Music': 'mod xm it s3m mtm umx mo3 669 med okt stm ult far spc sid vgm vgz gbs hes ay ym sap kss nsfe ',
 'Music Production Projects': 'flp als alp logicx logic ptx ptf pts cpr npr rpp song mmp mmpz ardour omf aaf sesx aup aup3 cwp cwb bwproj reason rns',
 'Audio Plugins & Presets': 'sf2 sf3 sfz dls vst vst3 aaxplugin clap component vstpreset fxp fxb fxz nksn nki nkm nkc nks ksd h2p fst adg adv agr maxpat amxd nmsv',
 'Sheet Music & Notation': 'mxl musicxml mscz mscx sib gp gp3 gp4 gp5 abc ly mei capx ptb tg tbt',
 'Playlists': 'm3u m3u8 pls xspf asx wpl mpcpl b4s aimppl zpl smil jspf',

    /* ---------------- Video ---------------- */
 'Videos': 'mp4 m4v mkv avi mov qt wmv asf flv f4v f4p webm mpg mpeg mpe mpv m2v m2p m2t m2ts mts mxf 3gp 3g2 3gpp ogv ogm vob ifo bup divx xvid rmvb rm rv amv bik smk dv dvr-ms mjpeg mj2 y4m yuv nsv wtv ivf evo gxf lrv thm trp tp',
 'Subtitles & Captions': 'srt ass ssa vtt sub sbv idx smi sami dfxp ttml lrc ttxt usf pjs rt jss aqt',
 'Video Editing Projects': 'prproj prel aep aepx aet drp drt fcpxml fcpxmld fcpbundle fcp imovielibrary imovieproj veg kdenlive mlt ved wlmp wve pds vpj mepx sfk xesc tscproj camproj cmproj osp nk hip hipnc',
 'Animation & Motion Graphics': 'swf fla xfl bvh anim riv lottie tgs skel atlas spine moho anme pencil2d pclx tvpp',

    /* ---------------- 3D, CAD, games ---------------- */
 '3D Models': 'obj fbx glb gltf dae 3ds blend max ma mb c4d ply usd usda usdc usdz lwo lws lwob lxo x3d x3db wrl vrml skp ztl zpr zbp b3d md2 md3 md5mesh md5anim smd vta pmx pmd vmd iqm ms3d off scn xsi hrc bgeo vdb nif kf dff txd col ifp',
 '3D Printing Files': 'stl 3mf gcode gco amf sl1 sl1s ctb cbddlp photon pwms pwmx lys lyt chitubox bgcode ufp makerbot x3g',
 'CNC & Laser Cutting': 'ngc tap cnc lbrn lbrn2 rd lc',
 'CAD & Engineering Drawings': 'dwg dxf dwf dwfx dwt dws dgn step stp iges igs sat sab sldprt sldasm slddrw ipt iam idw ipn prt drw catpart catproduct catdrawing cgr f3d f3z fcstd psm pwd 3dm rvt rfa rte rft ifc ifcxml ifczip vwx nwd nwc jt x_t x_b tcw scad openscad brep',
 'Electronics & PCB Design': 'kicad_pcb kicad_sch kicad_pro kicad_mod kicad_sym kicad_wks kicad_dru gbr gtl gbl gto gbo gts gtp gbp gko gm1 drl xln brd sch pcbdoc schdoc prjpcb pcblib schlib dsn opj olb lbr fzz fzpz cir spice sp ckt sv svh vhdl',
 'Game Engine Assets': 'unitypackage unity unity3d uasset umap uexp ubulk uplugin uproject upk assetbundle tres tscn pck vmf vtx vvd wad gcf ncf mpq casc xnb',
 'Game Mods & Add-Ons': 'esp esm esl bsa ba2 pk3 pk4 pk7 gma vpk fomod pak ytd rpf oiv asi lml',
 'Tilemaps & Level Data': 'tmx tmj tsj tiled ldtk ldtkl ogmo oel lvl level bsp',
 'RPG Maker & Visual Novel Files': 'rpgproject rmmzproject rmmvproject rvproj rvproj2 rpgmvp rpgmvm rpgmvo rpgmvu rvdata rvdata2 rxdata rxproj rpy rpyc rpa rpym ink yarn twee',
 'ROMs & Emulation': 'nes unf unif fds smc sfc swc gb gbc gba sgb nds dsi 3dsx cia cci cxi xci nsp nsz nro nso nca wbfs gcm gcz rvz ciso nkit n64 z64 v64 ndd gen sms gg sg pce sgx a26 a52 a78 lnx jag j64 ngp ws vec int chd gdi cso pbp psx zso',
 'Game Save Files': 'sav sl2 savx srm sgm gam',
 'Avatars & VR Assets': 'vrm vrma vrca vrcw vsfavatar vsfa vxm vap',
 'Simulator Add-Ons': 'scs bgl air fspx acf',

    /* ---------------- Science & engineering ---------------- */
 'Maps & GIS Data': 'shp shx prj sbx kml kmz gpx geojson topojson osm pbf mbtiles gpkg gml mif lyr mxd aprx qgz qgs wkt wkb las laz e57 tfw jgw ecw dem',
 'Fitness & Activity Data': 'fit tcx pwx hrm zwo erg mrc trn',
 'Scientific & Medical Data': 'dcm dicom nii nifti mgz mgh nrrd fits fts fz nc cdf netcdf mseed sgy segy edf fcs cel ab1 scf jdx dx mzml mzxml wiff',
 'Bioinformatics & Chemistry': 'pdb ent mol mol2 sdf xyz cif mmcif pdbqt cml fasta fa fna faa fastq fq gbk genbank embl sam bam cram bcf bed bedgraph bigwig gff gff3 gtf nwk newick phy aln sto seq',
 'Math & Engineering Software': 'nb nbp wl wls mlx mlapp slx slxc ggb tns sagews sws wxmx mw mws mpl mtw mpj opju jmp sas sps',
 'Network & Remote Access Files': 'pcap pcapng har saz snoop ntar rdp rdg ica pbk mobileconfig vnc ovpn',
 'Certificates & Security Keys': 'pem crt cer der csr p12 pfx p7b p7c p7s p8 jks keystore truststore bks asc gpg pgp sig sst crl ppk kbx',
 'Logs & Crash Dumps': 'log logs dmp mdmp hdmp hprof etl evtx evt crash core trace stacktrace wer tombstone',

    /* ---------------- Shortcuts & links ---------------- */
 'Shortcuts & Links': 'lnk url webloc desktop website pif glk alias',
 'Torrents & Download Links': 'torrent magnet nzb metalink meta4 ed2k'
  };

  /* ------------------------------------------------------------------
   * Build the lookup table: extension -> category
   * (first group that claims an extension wins)
   * ------------------------------------------------------------------ */
  const EXT = Object.create(null);
  Object.keys(GROUPS).forEach(function (category) {
    GROUPS[category].split(/\s+/).filter(Boolean).forEach(function (ext) {
      if (!(ext in EXT)) EXT[ext] = category;
    });
  });

  /* ------------------------------------------------------------------
   * Helpers
   * ------------------------------------------------------------------ */
  function getExtension(path) {
    const filename = String(path || '').split('/').pop() || '';
    const dot = filename.lastIndexOf('.');
    return dot > 0 ? filename.slice(dot + 1).toLowerCase() : '';
  }

  // "ZyroxAFK_v2-final" -> "zyrox afk v2 final" (for keyword matching)
  function words(name) {
    return String(name || '')
      .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
      .replace(/[_\-.]+/g, ' ')
      .toLowerCase();
  }

  function hasWord(text, list) {
    return list.some(function (w) {
      return new RegExp('(^|[^a-z])' + w + '([^a-z]|$)').test(text);
    });
  }

  /* Minecraft-aware rules for .jar and archives (zip / rar / 7z) */
  function minecraftRule(ext, filename) {
    const text = words(filename);

    if (ext === 'jar') {
      if (hasWord(text, ['fabric', 'forge', 'neoforge', 'quilt', 'liteloader', 'rift', 'mod'])) {
        return 'Minecraft Mods';
      }
      return 'Minecraft Plugins';
    }

    if (ext === 'zip' || ext === 'rar' || ext === '7z') {
      if (/modpack|mod pack/.test(text)) return 'Minecraft Modpacks';
      if (/resource ?pack|texture ?pack|textures? pack/.test(text)) return 'Minecraft Resource Packs';
      if (/data ?pack/.test(text)) return 'Minecraft Data Packs';
      if (hasWord(text, ['shader', 'shaders'])) return 'Minecraft Shaders';
      if (hasWord(text, ['plugin', 'plugins'])) return 'Minecraft Plugins';
    }
    return null;
  }

  function categorize(path) {
    const filename = String(path || '').split('/').pop() || '';
    const ext = getExtension(filename);
    return minecraftRule(ext, filename) || EXT[ext] || FALLBACK_CATEGORY;
  }

  // "zyroxAfk.jar" -> "Zyrox Afk"   |   "my_cool-tool_v2.zip" -> "My Cool Tool V2"
  function prettyName(filename) {
    let base = String(filename || '').split('/').pop() || '';
    const dot = base.lastIndexOf('.');
    if (dot > 0) base = base.slice(0, dot);

    base = base
      .replace(/([a-z])([A-Z]{2,})/g, '$1 $2')      // zyroxAFK -> zyrox AFK
      .replace(/([a-z0-9])([A-Z][a-z])/g, '$1 $2')  // zyroxAfk -> zyrox Afk
      .replace(/[_\-]+/g, ' ')
      .replace(/(?<!\d)\.|\.(?!\d)/g, ' ')          // keep dots inside versions (1.2.0)
      .replace(/\s+/g, ' ')
      .trim();

    if (!base) return String(filename || 'Untitled');

    return base.split(' ').map(function (word) {
      // AFK, GUI stay as-is; brand casing like EssentialsX is kept; plain words are capitalised
      return word.charAt(0).toUpperCase() + word.slice(1);
    }).join(' ');
  }

  root.ZyroxCategories = {
    categorize: categorize,
    prettyName: prettyName,
    getExtension: getExtension,
    fallback: FALLBACK_CATEGORY,
    extensionCount: Object.keys(EXT).length,
    categoryCount: Object.keys(GROUPS).length,
    groups: GROUPS
  };

})(typeof window !== 'undefined' ? window : globalThis);
