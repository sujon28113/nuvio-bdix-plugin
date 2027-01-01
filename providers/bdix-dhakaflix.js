/**
 * bdix-dhakaflix - Built for Nuvio
 */
var __async = (__this, __arguments, generator) => {
  return new Promise((resolve, reject) => {
    var fulfilled = (value) => {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    };
    var rejected = (value) => {
      try {
        step(generator.throw(value));
      } catch (e) {
        reject(e);
      }
    };
    var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
    step((generator = generator.apply(__this, __arguments)).next());
  });
};

// <define:__BDIX_CATALOG__>
var define_BDIX_CATALOG_default = { hosts: ["http://172.16.50.14", "http://172.16.50.12", "http://172.16.50.7", "http://172.16.50.9"], shards: { "m/00.json": '{"100":[[2,"/DHAKA-FLIX-7/English%20Movies/%281998%29/Lock%2C%20Stock%20and%20Two%20Smoking%20Barrels%20%281998%29%20720p/Lock.Stock.and.Two.Smoking.Barrels.1998.720p.BluRay.x264.YIFY.mp4","720p","811 MB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%281998%29%201080p/Lock%2C%20Stock%20and%20Two%20Smoking%20Barrels%20%281998%29%201080p/Lock%2C%20Stock%20and%20Two%20Smoking%20Barrels%20%281998%29%201080p%20BluRay%20x265%20HEVC%20AAC%205.1%20ESub-afm72.mkv","1080p","4.13 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%281998%29%201080p/Lock%2C%20Stock%20and%20Two%20Smoking%20Barrels%20%281998%29%201080p/Lock%2C%20Stock%20and%20Two%20Smoking%20Barrels%20%281998%29%201080p%20BluRay%20x265%20HEVC%20AAC%205.1%20MSubs-Tigole.mkv","1080p","2.52 GB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/165.%20Lock%2C%20Stock%20and%20Two%20Smoking%20Barrels%20%281998%29%201080p/Lock%20Stock%20and%20Two%20Smoking%20Barrels%20%281998%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-mkvA.mkv","1080p","1.64 GB"]],"200":[[2,"/DHAKA-FLIX-7/English%20Movies/%281998%29/Star%20Trek-Insurrection%20%281998%29%20720p/Star.Trek.Insurrection.1998.720p.BRrip.x264.YIFY.mp4","720p","725 MB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%281998%29%201080p/Star%20Trek-Insurrection%20%281998%29%201080p/Star%20Trek-Insurrection%20%281998%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20MSubs-Tigole.mkv","1080p","2.15 GB"]],"300":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282006%29%201080p/The%20Science%20of%20Sleep%20%282006%29%201080p/The.Science.of.Sleep.2006.1080p.BluRay.H264.AAC-RARBG.mp4","1080p","2.02 GB"]],"500":[[2,"/DHAKA-FLIX-7/English%20Movies/%281960-1994%29/Reservoir%20Dogs%20%281992%29%20720p%20%5BDual%20Audio%5D/Reservoir%20Dogs%20%281992%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1021 MB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/098.%20Reservoir%20Dogs%20%281992%29%201080p%20%5BDual%20Audio%5D/Reservoir%20Dogs%20%281992%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","2.16 GB"]],"600":[[2,"/DHAKA-FLIX-7/English%20Movies/%281960-1994%29/Full%20Metal%20Jacket%20%281987%29%20720p/Full.Metal.Jacket.1987.720p.BrRip.YIFY.mp4","720p","751 MB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/110.%20Full%20Metal%20Jacket%20%281987%29%201080p/Full%20Metal%20Jacket%20%281987%29%20SE%201080p%20Bluray%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-Tigole.mkv","1080p","3.01 GB"]],"1600":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/French%20Language/The%20Double%20Life%20of%20V%C3%A9ronique%20%281991%29%201080p%20%28France%29/The%20Double%20Life%20of%20Veronique%20%281991%29%20REM%20French%201080p%20BluRay%20x265%20HEVC%2010bit%20AC3%205.1%20MSubs-MsMod.mkv","1080p","1.7 GB"],[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Polish%20Language/The%20Double%20Life%20of%20Veronique%20%281991%29%20720p%20%28Poland%29/The%20Double%20Life%20of%20Veronique%20%281991%29%20BluRay%20720p%20x264-XpoZ.mkv","720p","699 MB"]],"1700":[[2,"/DHAKA-FLIX-7/English%20Movies/%281960-1994%29/Misery%20%281990%29%20720p/Misery.1990.720p.BRRip.900MB.MkvCage.com.mkv","720p","900 MB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%281995%29%201080p%20%26%20Before/Misery%20%281990%29%201080p/Misery%20%281990%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-Silence.mkv","1080p","4.13 GB"]],"1900":[[2,"/DHAKA-FLIX-7/English%20Movies/%282000%29/Traffic%20%282000%29%20720p/Traffic.2000.720p.BluRay.x264.YIFY.mp4","720p","989 MB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282000%29%201080p/Traffic%20%282000%29%201080p/Traffic%20%282000%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-afm72.mkv","1080p","5.85 GB"]],"2000":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/German%20Language/Aguirre%2C%20the%20Wrath%20of%20God%20%281972%29%20720p%20%28Germany%29/Aguirre.the.Wrath.of.God.1972.German.720p.BluRay.x264.ESub-Pahe.mkv","720p","751 MB"]],"2100":[[2,"/DHAKA-FLIX-7/English%20Movies/%282001%29/The%20Last%20Castle%20%282001%29%20720p/The.Last.Castle.2001.720p.BRRip.x264.AAC-ETRG.mp4","720p","986 MB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282001%29%201080p/The%20Last%20Castle%20%282001%29%201080p/The.Last.Castle.2001.1080p.BluRay.x264-RARBG.mp4","1080p","2.5 GB"]],"2300":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%281996%29%201080p/Space%20Jam%20%281996%29%201080p/Space%20Jam%20%281996%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20MSubs-GetS.mkv","1080p","3.27 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%281996%29%201080p/Space%20Jam%20%281996%29%201080p/Space%20Jam%20%281996%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AC3%205.1%20MSubs-HxD.mkv","1080p","4.42 GB"]],"2900":[[2,"/DHAKA-FLIX-7/English%20Movies/%281999%29/The%20Astronaut%27s%20Wife%20%281999%29%20720p/The.Astronauts.Wife.1999.720p.BrRip.x264.YIFY.mp4","720p","751 MB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%281999%29%201080p/The%20Astronaut%27s%20Wife%20%281999%29%201080p/The.Astronauts.Wife.1999.1080p.BluRay.H264.AAC-RARBG.mp4","1080p","2.08 GB"]],"5000":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/French%20Language/Forbidden%20Games%20%281952%29%20720p%20%28France%29/Forbidden%20Games%20aka%20Jeux%20interdits%20%281952%29%20720p.BRrip.sujaidr%20%28pimprg%29.mkv","720p","899 MB"]],"7300":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%281996%29%201080p/One%20Fine%20Day%20%281996%29%201080p/One.Fine.Day.1996.1080p.BluRay.H264.AAC-RARBG.mp4","1080p","2.07 GB"]],"9100":[[2,"/DHAKA-FLIX-7/English%20Movies/%281996%29/The%20Craft%20%281996%29%20720p/The.Craft.1996.720p.BrRip.x264.YIFY.mp4","720p","650 MB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%281996%29%201080p/The%20Craft%20%281996%29%201080p/The%20Craft%20%281996%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20MSubs-Silence.mkv","1080p","3.42 GB"]],"9300":[[2,"/DHAKA-FLIX-7/English%20Movies/%281960-1994%29/Orlando%20%281992%29%20720p/Orlando.1992.720p.BluRay.999MB.x265.10bit-GalaxyRG.mkv","720p","984 MB"]],"9600":[[2,"/DHAKA-FLIX-7/English%20Movies/%282000%29/Big%20Momma%27s%20House%20%282000%29/Big%20Momma%27s%20House%20%282000%29.mkv","HD","321 MB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282000%29%201080p/Big%20Momma%27s%20House%20%282000%29%201080p/Big%20Momma%27s%20House%20%282000%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-pav69.mkv","1080p","3.04 GB"]],"9800":[[2,"/DHAKA-FLIX-7/English%20Movies/%281960-1994%29/Philadelphia%20%281993%29%20720p/Philadelphia.1993.720p.HDTV.x264.YIFY.mkv","720p","550 MB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%281995%29%201080p%20%26%20Before/Philadelphia%20%281993%29%201080p%20%5BDual%20Audio%5D/Philadelphia%20%281993%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-KmHD.mkv","1080p","2.15 GB"]],"9900":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282006%29%201080p/Grandma%27s%20Boy%20%282006%29%201080p/Grandma%27s%20Boy%20%282006%29%20UNRATED%201080p%20BluRay%20x265%20HEVC%2010bit%20AC3%205.1%20ESub.mkv","1080p","1.75 GB"]],"10200":[[2,"/DHAKA-FLIX-7/English%20Movies/%282008%29/The%20Day%20the%20Earth%20Stood%20Still%20%282008%29%20720p/The.Day.the.Earth.Stood.Still.2008.720p.BrRip.x264.YIFY.mp4","720p","752 MB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282008%29%201080p/The%20Day%20the%20Earth%20Stood%20Still%20%282008%29%201080p/The%20Day%20the%20Earth%20Stood%20Still%20%282008%29%201080p%20BluRay%20x265%20HEVC%20AAC%205.1%20MSubs-Tigole.mkv","1080p","2.27 GB"]],"10400":[[2,"/DHAKA-FLIX-7/English%20Movies/%281999%29/The%20Hurricane%20%281999%29%20720p/The.Hurricane.720p.x264YIFY.mkv","720p","652 MB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%281999%29%201080p/The%20Hurricane%20%281999%29%201080p/The.Hurricane.1999.1080p.BluRay.H264.AAC-RARBG.mp4","1080p","2.78 GB"]],"11000":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%281996%29%201080p/The%20Birdcage%20%281996%29%201080p/The%20Birdcage%20%281996%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-Panda.mkv","1080p","3.87 GB"]],"11400":[[2,"/DHAKA-FLIX-7/English%20Movies/%282005%29/The%20New%20World%20%282005%29%20720p%20%5BDual%20Audio%5D/The%20New%20World%20%282005%29%20EXTENDED%20REM%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.79 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282005%29%201080p/The%20New%20World%20%282005%29%201080p%20%5BDual%20Audio%5D/The%20New%20World%20%282005%29%20EXTENDED%20REM%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","2.95 GB"]],"12100":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282002%29%201080p/Windtalkers%20%282002%29%201080p/Windtalkers%20%282002%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20MSubs-Tigole.mkv","1080p","5.23 GB"]],"12400":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282008%29%201080p/Redbelt%20%282008%29%201080p/Redbelt%20%282008%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-afm72.mkv","1080p","4.17 GB"]],"12700":[[2,"/DHAKA-FLIX-7/English%20Movies/%282005%29/Dominion-Prequel%20to%20the%20Exorcist%20%282005%29%20720p%20%5BDual%20Audio%5D/Dominion%20Prequel%20to%20the%20Exorcist%20%282005%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.2 GB"]],"13300":[[2,"/DHAKA-FLIX-7/English%20Movies/%282008%29/Hell%20Ride%20%282008%29%20720p/Hell.Ride.2008.720p.BluRay.x264.YIFY.mp4","720p","699 MB"]],"13600":[[2,"/DHAKA-FLIX-7/English%20Movies/%282008%29/City%20of%20Ember%20%282008%29%20720p/City.of.Ember.2008.720p.BluRay.x264.YIFY.mp4","720p","757 MB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282008%29%201080p/City%20of%20Ember%20%282008%29%201080p/City%20of%20Ember%20%282008%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-pav69.mkv","1080p","2.22 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282008%29%201080p/City%20of%20Ember%20%282008%29%201080p/City%20of%20Ember%20%282008%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20MSubs-Tigole.mkv","1080p","3.13 GB"]],"13700":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282004%29/Home%20on%20the%20Range%20%282004%29%20720p/Home.on.the.Range.2004.720p.BluRay.x264.YIFY.mp4","720p","690 MB"]],"18900":[[2,"/DHAKA-FLIX-7/English%20Movies/%281960-1994%29/In%20Cold%20Blood%20%281967%29%20720p/In.Cold.Blood.1967.720p.BluRay.x264.ESub-Pahe.mkv","720p","1.1 GB"]],"21200":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/French%20Language/Confidences%20trop%20intimes%20%282004%29%20%28France%29/Confidenze%20troppo%20intime%20-%20Patrice%20Leconte%202004.avi","HD","698 MB"],[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/French%20Language/Intimate%20Strangers%20%282004%29%20%28France%29/intimate.strangers.avi","HD","914 MB"]],"24100":[[2,"/DHAKA-FLIX-7/English%20Movies/%282000%29/The%20Little%20Vampire%20%282000%29%20720p%20%5BDual%20Audio%5D/The%20Little%20Vampire%20%282000%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-MsMod.mkv","720p","925 MB"]],"25100":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282009%29/Tum%20Mile%20%282009%29%201080p/Tum%20Mile%20%282009%29%20Hindi%201080p%20WEBRip%20x264%20DD5.1%20ESub%20-%20mkvCinemas.mkv","1080p","3.73 GB"]],"25300":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Italian%20Movie/I%27m%20Not%20Scared%20%282003%29%20%28Italy%29/I%27m.Not.Scared.%28Io.non.ho.paura%29.%282003%29.DVDRip.x264.DTS.%5BTuGAZx%5D.avi","HD","1.69 GB"]],"35100":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282010%29/Right%20Yaaa%20Wrong%20%282010%29%201080p/Right%20Yaaa%20Wrong%202010%20WebRip%201080p%20Hindi%20DD%202.0%20x264%20ESub%20-%20mkvCinemas.mkv","1080p","3.25 GB"]],"38000":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Korean%20Language/Rainbow%20Eyes%20%282007%29%201080p%20WEBRip/Rainbow.Eyes.2007.Korean.1080p.WEB-DL.x265.HEVC.10bit.MSubs.mkv","1080p","1.42 GB"]],"38700":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282020%29%201080p/Bad%20Boys%20for%20Life%20%282020%29%201080p/Bad%20Boys%20for%20Life%20%282020%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-PSA.mkv","1080p","2.14 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/Bad%20Boys%20for%20Life%20%282020%29%20720p%20%5BDual%20Audio%5D/Bad%20Boys%20for%20Life%20%282020%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.24 GB"]],"39100":[[0,"/DHAKA-FLIX-14/Animation%20Movies%20%281080p%29/Dragon%20Ball%20Z-The%20World%27s%20Strongest%20%281990%29%201080p/Dragon%20Ball%20Z%20-%20Movie%2002%20-%20The%20World%27s%20Strongest%20%5B1080p%5D%20%5Bx265%5D%20%5Bpseudo%5D.mkv","1080p","658 MB"]],"40700":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Japanese%20Language/I%20Give%20My%20First%20Love%20to%20You%20%282009%29%20720p%20%28Japan%29/I.Give.My.First.Love.To.You.2009.Japanese.720p.BluRay.x264.ESub-Pahe.mkv","720p","900 MB"]],"50300":[[0,"/DHAKA-FLIX-14/Animation%20Movies%20%281080p%29/Ed%2C%20Edd%20n%20Eddy%27s%20Big%20Picture%20Show%20%282009%29%201080p%20%5BDual%20Audio%5D/Ed%20Edd%20n%20Eddys%20Big%20Picture%20Show%20%282009%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-TW4all.mkv","1080p","1.7 GB"]],"51200":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Korean%20Language/71-Into%20the%20Fire%20%282010%29%20720p/71.Into.The.Fire.2010.Korean.720p.BluRay.x264.ESub-Pahe.mkv","720p","1.19 GB"]],"51300":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Russian%20Language/The%20Barber%20of%20Siberia%20%281998%29%20%28Russia%29/The.Barber.of.Siberia.1998.iNTERNAL.DVDRip.XviD-MULTiPLY.avi","HD","700 MB"]],"51800":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282009%29/The%20Dolphin-Story%20of%20a%20Dreamer%20%282009%29/The%20Dolphin%20Story%20Of%20A%20Dreamer%20%5B2009%5D.avi","HD","702 MB"]],"53700":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Italian%20Movie/Un%27estate%20ai%20Caraibi%20%282009%29%20%28Italy%29/Un.Estate.Ai.Caraibi.2009.iTALiAN.DVDRip.XviD-Republic.CD1.avi","HD","699 MB"],[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Italian%20Movie/Un%27estate%20ai%20Caraibi%20%282009%29%20%28Italy%29/Un.Estate.Ai.Caraibi.2009.iTALiAN.DVDRip.XviD-Republic.CD2.avi","HD","701 MB"]],"54100":[[2,"/DHAKA-FLIX-7/English%20Movies/%282011%29/The%20Off%20Hours%20%282011%29%20720p/The.Off.Hours.2011.720p.WEB-DL.750MB.MkvCage.mkv","720p","751 MB"]],"57800":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282012%29/Ice%20Age-Continental%20Drift%20%282012%29%20720p/Ice.Age.Continental.Drift.2012.720p.BluRay.x264.YIFY.mp4","720p","600 MB"],[0,"/DHAKA-FLIX-14/Animation%20Movies%20%281080p%29/Ice%20Age-Continental%20Drift%20%282012%29%201080p%20%5BDual%20Audio%5D/Ice%20Age%20Continental%20Drift%20%282012%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-MsHeist.mkv","1080p","2.96 GB"]],"59500":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Chinese%20Language/Jade%20Warrior%20%282006%29%20%28China%29/Jade%20Warrior%20%282006%29%20DVDrip%20%5BFT%20BD.NET%5D.avi","HD","699 MB"]],"59900":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282011%29/Gaganam%20%282011%29%201080p%20%5BDual%20Audio%5D/Gaganam%20%282011%29%20UNCUT%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BTelugu%205.1%5D%20-DMV.mkv","1080p","1.84 GB"],[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2011/Gaganam%20%5B2011%5D/Gaganam%20%282011%29%20BRrip.mp4","HD","851 MB"]],"61400":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282011%29/Thank%20You%20%282011%29%201080p/Thank%20You%20%282011%29%20Hindi%201080p%20BluRay%20x264%20DD5.1%20ESub%20-%20mkvCinemas.mkv","1080p","3.8 GB"]],"71700":[[2,"/DHAKA-FLIX-7/English%20Movies/%282010%29/Repeaters%20%282010%29%20720p/Repeaters.2010.720p.BluRay.x264-%5BYTS.AM%5D.mp4","720p","767 MB"]],"71900":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282011%29/Always%20Kabhi%20Kabhi%20%282011%29%20720p/Always%20Kabhi%20Kabhi%20%282011%29%20720p%20DVDRip%20x264%20AC3%205.1%20ESubs%20%7BTeam%20DUS%7D.mkv","720p","2.19 GB"],[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282011%29/Always%20Kabhi%20Kabhi%20%282011%29%201080p/Always%20Kabhi%20Kabhi%202011%20WebRip%201080p%20Hindi%20AAC%202.0%20x264%20-%20mkvCinemas.mkv","1080p","3.12 GB"]],"75900":[[2,"/DHAKA-FLIX-7/English%20Movies/%282011%29/My%20Week%20with%20Marilyn%20%282011%29%20720p/My.Week.with.Marilyn.2011.720p.BluRay.x264.VPPV.mp4","720p","790 MB"]],"76600":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282022%29%201080p/Avatar-The%20Way%20of%20Water%20%282022%29%201080p%20%5BDual%20Audio%5D/Avatar%20The%20Way%20of%20Water%20%282022%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","3.83 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282022%29/Avatar-The%20Way%20of%20Water%20%282022%29%20720p%20%5BDual%20Audio%5D/Avatar%20The%20Way%20of%20Water%20%282022%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","2 GB"]],"81000":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282009%29%20%26%20Before/Chitram%20Bhalare%20Vichitram%20%281992%29%20720p%20%5BDual%20Audio%5D/Chitram%20Bhalare%20Vichitram%20%281992%29%20x264%20720p%20HDRiP%20%7BDual%20Audio%7D%20%5BHindi%20DD%202.0%20%2B%20Telugu%202.0%5D.mkv","720p","1.2 GB"]],"82700":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282013%29%201080p/After%20Earth%20%282013%29%201080p/After%20Earth%20%282013%29%20%5B1080p%5D.mp4","1080p","1.99 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282013%29/After%20Earth%20%282013%29%20720p%20%5BDual%20Audio%5D/After%20Earth%20%282013%29%20720p%20BluRay%20x264%20MSubs%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%202.0%5D%20-GOPIS.mkv","720p","928 MB"]],"84200":[[2,"/DHAKA-FLIX-7/English%20Movies/%282012%29/For%20a%20Good%20Time%2C%20Call...%20%282012%29%20720p%20%5BDual%20Audio%5D/For%20a%20Good%20Time%20Call%20%282012%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","929 MB"]],"86000":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Korean%20Language/Always%20%282011%29%201080p%20%5BDual%20Audio%5D/Always%20%282011%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BKorean%205.1%5D%20-mkvC.mkv","1080p","1.81 GB"]],"117100":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282010%29/Bengaloored%20%282010%29/Bengaloored%20%282010%29.avi","HD","698 MB"]],"122800":[[2,"/DHAKA-FLIX-7/English%20Movies/%282012%29/Freelancers%20%282012%29%20720p/Freelancers.2012.BluRay.720p.x264.YIFY.mp4","720p","651 MB"]],"126400":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282012%29/Gangs%20of%20Wasseypur%20II%20%282012%29%201080p/Gangs%20of%20Wasseypur%20-%20Part%202%20%282012%29%20Hindi%201080p%20BluRay%20x264%20DD5.1%20ESub%20-%20mkvCinemas.mkv","1080p","4.62 GB"],[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282012%29/Gangs%20of%20Wasseypur%20II%20%282012%29%201080p/Gangs%20of%20Wasseypur%20-%20Part%202%20%282012%29%20Hindi%201080p%20BluRay%20x265%20HEVC%20AAC%205.1%20ESub%20-Natty.mkv","1080p","4.17 GB"]],"133200":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Korean%20Language/Masquerade%20%282012%29%20720p/Masquerade.2012.720p.BRRip.x264.MkvCage.ws.mkv","720p","1.26 GB"]],"136400":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282013%29%201080p/2%20Guns%20%282013%29%201080p/2%20Guns%20%282013%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-MZABI.mkv","1080p","1.52 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282013%29/2%20Guns%20%282013%29%20720p%20%5BDual%20Audio%5D/2%20Guns%20%282013%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.07 GB"]],"140300":[[2,"/DHAKA-FLIX-7/3D%20Movies/Kung%20Fu%20Panda%203%20%282016%29%201080p%20%5B3D%5D/Kung.Fu.Panda.3.2016.3D.1080p.BluRay.6CH.ShAaNiG.mkv","1080p","1.85 GB"],[0,"/DHAKA-FLIX-14/Animation%20Movies/%282016%29/Kung%20Fu%20Panda%203%20%282016%29%20720p%20%5BDual%20Audio%5D/Kung%20Fu%20Panda%203%20%282016%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","974 MB"],[0,"/DHAKA-FLIX-14/Animation%20Movies%20%281080p%29/Kung%20Fu%20Panda%203%20%282016%29%201080p%20%5BDual%20Audio%5D/Kung%20Fu%20Panda%203%20%282016%29%201080p%20BluRay%20x265%20HEVC%20MSubs%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","1.91 GB"]],"154400":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282014%29%201080p/The%20Drop%20%282014%29%201080p/The%20Drop%20%282014%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20MSubs-Tigole.mkv","1080p","3.68 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282014%29/The%20Drop%20%282014%29%20720p/The.Drop.2014.720p.BluRay.x264.YIFY.mp4","720p","812 MB"]],"156700":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282013%29%201080p/The%20Kings%20of%20Summer%20%282013%29%201080p/The.Kings.of.Summer.2013.1080p.BluRay.x264.AAC-ETRG.mp4","1080p","1.39 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282013%29/The%20Kings%20Of%20Summer%20%282013%29%20720p/The.Kings.Of.Summer.2013.720p.BluRay.700MB.ShAaNiG.com.mkv","720p","708 MB"]],"157800":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282000%29/Har%20Dil%20Jo%20Pyar%20Karega...%20%282000%29%201080p/Har%20Dil%20Jo%20Pyar%20Karega%20%282000%29%20Hindi%201080p%20WEBRip%20x264%20DD2.0%20ESub%20-%20mkvCinemas.mkv","1080p","3.92 GB"]],"169800":[[2,"/DHAKA-FLIX-7/English%20Movies/%282013%29/The%20Retrieval%20%282013%29%20720p/The.Retrieval.2013.720p.BluRay.x264.YIFY.mp4","720p","751 MB"]],"171000":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%281995%29%20%26%20Before/Sir%20%281993%29%201080p/Sir%20%281993%29%20Hindi%201080p%20WEBRip%20x264%20DD2.0%20ESub%20-%20mkvCinemas.mkv","1080p","3.77 GB"]],"189800":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282013%29/Gippi%20%282013%29%201080p/Gippi%20%282013%29%20Hindi%201080p%20WEBRip%20x264%20DD5.1%20ESub%20-%20mkvCinemas.mkv","1080p","2.7 GB"]],"195300":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Chinese%20Language/The%20Chef%2C%20The%20Actor%2C%20The%20Scoundrel%20%282013%29%201080p%20%28China%29/The.Chef.the.Actor.and.the.Scoundrel.2013.BluRay.1080p.5.1CH.x264.Ganool.mkv","1080p","1.41 GB"]],"216500":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2013/Desingu%20Raja%20%282013%29%20Tamil/Desingu%20Raja%20%282013%29%20Tamil%20TCRip%20x264%201CDRip%20700MB.mkv","HD","699 MB"]],"226200":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282009%29%20%26%20Before/Pournami%20%282006%29%20720p%20%28Hindi%20Dubbed%29/Pournami%20%282006%29%20720p%20Hindi%20Dubbed%20720P%20Hd%20Rip%20Ac3.mkv","720p","1.45 GB"]],"227200":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282013%29/Barbie%20%26%20Her%20Sisters%20in%20a%20Pony%20Tale%20%282013%29%20720p%20%5BDual%20Audio%5D/Barbie%20%26%20Her%20Sisters%20in%20a%20Pony%20Tale%20%282013%29%20720p%20BluRay%20x264%20MSubs%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvA.mkv","720p","788 MB"]],"227300":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282014%29%201080p/Stretch%20%282014%29%201080p/Stretch.2014.1080p.BluRay.x264.YIFY.mp4","1080p","1.44 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282014%29/Stretch%20%282014%29%20720p/Stretch.2014.720p.BluRay.x264.YIFY.mp4","720p","752 MB"]],"234200":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282014%29%201080p/Pride%20%282014%29%201080p/Pride%20%282014%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20MSubs-Tigole.mkv","1080p","4.55 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282014%29/Pride%20%282014%29%20720p/Pride.2014.720p.BluRay.x264.YIFY.mp4","720p","862 MB"]],"242900":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/French%20Language/The%20Bathers%20%282003%29%20%28France%29/The%20Bathers%20%28Les%20baigneuses%29%20%282003%29%20%28Fre-Fra%29%20AdultDrama%20%5BX%20ns%5D.avi","HD","696 MB"]],"245700":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282014%29%201080p/Mr.%20Turner%20%282014%29%201080p/Mr.%20Turner%20%282014%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20MSubs-Tigole.mkv","1080p","6.55 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282014%29/Mr.%20Turner%20%282014%29%20720p/Mr..Turner.2014.720p.BluRay.x264.YIFY.mp4","720p","984 MB"]],"262500":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282015%29%201080p/Insurgent%20%282015%29%201080p%20%5BDual%20Audio%5D/Insurgent%20%282015%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","2.04 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282015%29/Insurgent%20%282015%29%20720p%20%5BDual%20Audio%5D/The%20Divergent%20Series%20Insurgent%20%282015%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.23 GB"]],"266500":[[2,"/DHAKA-FLIX-7/English%20Movies/%282014%29/Dr.%20Cabbie%20%282014%29%20720p/Dr%20Cabbie%20%282014%29%20Hindi%20DVDRip%20720p%20Esubs%20800MB.mkv","720p","870 MB"]],"267800":[[2,"/DHAKA-FLIX-7/English%20Movies/%282016%29/Sundown%20%282016%29%20720p%20WEBRip/Sundown.2016.720p.WEB-DL.800MB.MkvCage.mkv","720p","802 MB"]],"271200":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282014%29/Heropanti%20%282014%29%201080p/Heropanti%20%282014%29%20Hindi%201080p%20WEBRip%20x264%20DD5.1%20ESub%20-%20mkvCinemas.mkv","1080p","3.73 GB"]],"277700":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282000%29/Tera%20Jadoo%20Chal%20Gayaa%20%282000%29%20720p/Tera%20Jadoo%20Chal%20Gayaa%20%282000%29%20Hindi%20720p%20AMZN%20WEBRip%20x264%20AAC%202.0%20ESub%20-%20mkvCinemas.mkv","720p","1.29 GB"]],"280000":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282013%29%201080p/Lemon%20Tree%20Passage%20%282013%29%201080p/Lemon%20Tree%20Passage%20%282013%29%201080p.mp4","1080p","1.24 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282013%29/Lemon%20Tree%20Passage%20%282013%29%20720p/Lemon.Tree.Passage.2013.720p.BluRay.x264.YIFY.mp4","720p","697 MB"]],"291900":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282014%29/Little%20Terrors%20%282014%29%20720p%20%5BDual%20Audio%5D/Little%20Terrors%20%282014%29%20720p%20WEB-DL%20x264%20AAC%20%5BDual%20Audio%5D%5BHindi%2BEnglish%5D%20SunGeorge.mkv","720p","986 MB"]],"296100":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282015%29%201080p/The%20Night%20Before%20%282015%29%201080p%20%5BDual%20Audio%5D/The%20Night%20Before%20%282015%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","1.73 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282015%29/The%20Night%20Before%20%282015%29%20720p%20%5BDual%20Audio%5D/The%20Night%20Before%20%282015%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.05 GB"]],"297400":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Korean%20Language/Socialphobia%20%282014%29%20720p%20HDRip/Socialphobia.2014.Korean.720p.HDRip.x264.AAC-Mkvking.mkv","720p","951 MB"]],"306400":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%281995%29%20%26%20Before/Do%20Raaste%20%281969%29%201080p/Do%20Raaste%20%281969%29%20Hindi%201080p%20WEBRip%20x264%20DD2.0%20ESub%20-%20mkvCinemas.mkv","1080p","3.92 GB"]],"308200":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%281995%29%20%26%20Before/Insaf%20Ka%20Tarazu%20%281980%29%20720p/Insaf%20Ka%20Tarazu%201980%20WebRip%20720p%20Hindi%20AAC%202.0%20x264%20ESub%20-%20mkvCinemas.mkv","720p","1.16 GB"]],"316000":[[2,"/DHAKA-FLIX-7/English%20Movies/%282015%29/Miles%20Ahead%20%282015%29%20720p/Miles.Ahead.2015.720p.BRRip.900MB.MkvCage.mkv","720p","902 MB"]],"316200":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282003%29/Supari%20%282003%29%201080p/Supari%20%282003%29%20Hindi%201080p%20WEBRip%20x264%20AAC%20-%20mkvCinemas.mkv","1080p","3.05 GB"]],"316900":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282015%29/Roy%20%282015%29%201080p/Roy%20%282015%29%20Hindi%201080p%20BluRay%20x264%20DD5.1%20ESub%20-%20mkvCinemas.mkv","1080p","4.21 GB"]],"325200":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2014/Nagaravaridhi%20Naduvil%20Njan%20%282014%29%20%28Malayalam%29/Nagaravaridhi%20Naduvil%20Njan%20%282015%29%20Malayalam%20900MB%20DVDRip%20ESubs%20x264%20Team%20DDH~RG.mp4","HD","900 MB"]],"336000":[[2,"/DHAKA-FLIX-7/English%20Movies/%282017%29/The%20Glass%20Castle%20%282017%29%20720p/The.Glass.Castle.2017.720p.BRRip.MkvCage.mkv","720p","1.15 GB"]],"339900":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282017%29/Adventures%20of%20Omanakuttan%20%282017%29%20720p%20%5BDual%20Audio%5D/Adventures%20of%20Omanakuttan%20%282017%29%20UNCUT%20720p%20WEBRip%20x264%20%5BDual%20Audio%5D%5BHindi%20DD2.0%2BMalayalam%202.0%5D%20-DMV.mkv","720p","1.6 GB"]],"341900":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2015/Ivide%20%282015%29%20%28Malayalam%29/Ivide%20%282015%29%20Malayalam%20DVDRip%20x264%20AAC%205.1%20E-Subs-MBRHDRG.mkv","HD","696 MB"]],"349200":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282016%29/Zero%20%282016%29%20720p%20%5BDual%20Audio%5D/Zero%20%282016%29%20720p%20UNCUT%20HDRip%20x264%20Eng%20Subs%20%5BDual%20Audio%5D%20%5BHindi%20DD%202.0%20-%20Tamil%202.0%5D.mkv","720p","1.25 GB"]],"353500":[[2,"/DHAKA-FLIX-7/English%20Movies/%282015%29/Essex%20Boys-Law%20of%20Survival%20%282015%29%20720p/Essex.Boys.Laws.Of.Survival.2015.720p.BluRay.750MB.ShAaNiG.mkv","720p","749 MB"]],"362100":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282001%29/Aashiq%20%282001%29%201080p/Aashiq%20%282001%29%20Hindi%201080p%20WEBRip%20x264%20AAC%202.0%20ESub%20-%20mkvCinemas.mkv","1080p","3.79 GB"]],"368600":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%281996%29/Namak%20%281996%29%20720p/Namak%201996%20WebRip%20720p%20Hindi%20AAC%202.0%20x264%20ESub%20-%20mkvCinemas.mkv","720p","1.3 GB"]],"369300":[[2,"/DHAKA-FLIX-7/English%20Movies/%282016%29/The%20Limehouse%20Golem%20%282016%29%20720p%20WEBRip/The.Limehouse.Golem.2016.720.WEB-DL.850MB.MkvCage.mkv","720p","853 MB"]],"370800":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282017%29/Motta%20Shiva%20Ketta%20Shiva%20%282017%29%20720p%20%5BDual%20Audio%5D/Motta%20Shiva%20Ketta%20Shiva%20%282017%29%20UNCUT%20720p%20HDRip%20x264%20%5BDual%20Audio%5D%5BHindi%20DD2.0%2BTamil%20DD5.1%5D%20-Dr.S.mkv","720p","1.32 GB"]],"373200":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Chinese%20Language/Detective%20Chinatown%20%282015%29%20720p%20WEBRip%20%28China%29/Detective.Chinatown.2015.Chinese.720p.WEBRip.x264.ESub-Pahe.mkv","720p","999 MB"]],"378200":[[2,"/DHAKA-FLIX-7/English%20Movies/%282016%29/The%20Perfect%20Match%20%282016%29%20720p/The.Perfect.Match.2016.720p.BRRip.850MB.MkvCage.mkv","720p","852 MB"]],"383200":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Other%20Language/Bitcoins%20Heist%20%282016%29%20720p%20%28Vietnam%29/Bitcoin.Heist.2016.720p.BRRip.999MB.MkvCage.mkv","720p","1001 MB"]],"401200":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282018%29%201080p/Kursk%20%282018%29%201080p/Kursk.2018.1080p.BRRip.x264-MkvCage.ws.mkv","1080p","2.26 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282018%29/Kursk%20%282018%29%20720p/Kursk.2018.720p.BRRip.x264-MkvCage.ws.mkv","720p","1.07 GB"]],"402900":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282018%29%201080p/Ocean%27s%208%20%282018%29%201080p/Oceans.Eight.2018.1080p.BRRip.x264.MkvCage.ws.mkv","1080p","2.07 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282018%29/Ocean%27s%208%20%282018%29%20720p%20720p%20%5BDual%20Audio%5D/Ocean%27s%20Eight%20%282018%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-%20mkvC.mkv","720p","936 MB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282018%29/Ocean%27s%208%20%282018%29%20720p%20720p%20%5BDual%20Audio%5D/Oceans.Eight.2018.720p.BRRip.x264.MkvCage.ws.mkv","720p","1000 MB"]],"403300":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282019%29%201080p/A%20Hidden%20Life%20%282019%29%201080p/A.Hidden.Life.2019.1080p.BluRay.x264.DD5.1.ESub-GalaxyRG.mkv","1080p","1.6 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/A%20Hidden%20Life%20%282019%29%20720p%20%5BDual%20Audio%5D/A%20Hidden%20Life%20%282019%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-%20mkvC.mkv","720p","1.75 GB"]],"405800":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282015%29/Sankarabharanam%20%282015%29%20720p%20%5BDual%20Audio%5D/Sankarabharanam%20%282015%29%20UNCUT%20720p%20HDRip%20x264%20%5BDual%20Audio%5D%5BHindi%20DD2.0%2BTelugu%202.0%5D.mkv","720p","1.54 GB"],[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282015%29/Sankarabharanam%20%282015%29%20720p%20%5BDual%20Audio%5D/Sankarabharanam%20%282015%29%20UNCUT%20720p%20WEBRip%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BTelugu%202.0%5D%20-DMV.mkv","720p","1.42 GB"]],"406000":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Other%20Language/The%20Teacher%20%282016%29%20720p%20%28Slovakia%29/The%20Teacher%20a.k.a%20Ucitelka%20%282016%29%20Slovak%20720p%20BluRay%20x264%20MSubs-MkvCage.mkv","720p","952 MB"]],"412000":[[2,"/DHAKA-FLIX-7/English%20Movies/%282017%29/Small%20Town%20Crime%20%282017%29%20720p/Small.Town.Crime.2017.720p.BRRip.850MB.MkvCage.mkv","720p","853 MB"]],"412200":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Turkish%20Language/Tereddut%20%282016%29%20720p%20%28Turkey%29/Tereddut.2016.720p.WEB-DL.800MB.MkvCage.mkv","720p","801 MB"]],"419700":[[2,"/DHAKA-FLIX-7/English%20Movies/%282017%29/Sandy%20Wexler%20%282017%29%20720p%20WEBRip/Sandy.Wexler.2017.NF.720p.WEBRiP.x264.ShAaNiG.mkv","720p","1.2 GB"]],"424600":[[2,"/DHAKA-FLIX-7/English%20Movies/%282017%29/The%20Immortal%20Life%20of%20Henrietta%20Lacks%20%282017%29%20720p/The.Immortal.Life.of.Henrietta.Lacks.2017.720p.BRRip.850MB.MkvCage.mkv","720p","853 MB"]],"427800":[[2,"/DHAKA-FLIX-7/English%20Movies/%282016%29/Capture%20Kill%20Release%20%282016%29%20720p%20WEBRip/Capture.Kill.Release.2016.720p.WEB-DL.750MB.MkvCage.mkv","720p","741 MB"]],"427900":[[2,"/DHAKA-FLIX-7/English%20Movies/%282017%29/Home%20Again%20%282017%29%20720p/Home.Again.2017.720p.BRRip.900MB.MkvCage.mkv","720p","901 MB"]],"429200":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282017%29%201080p/Good%20Time%20%282017%29%201080p/Good%20Time%20%282017%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-MsHeist.mkv","1080p","1.57 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282017%29/Good%20Time%20%282017%29%20720p/Good.Time.2017.720p.BRRip.950MB.MkvCage.mkv","720p","953 MB"]],"429300":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282018%29%201080p/Adrift%20%282018%29%201080p%20%5BDual%20Audio%5D/Adrift%20%282018%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","1.94 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282018%29/Adrift%20%282018%29%20720p%20%5BDual%20Audio%5D/Adrift%20%282018%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1 GB"]],"435800":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Chinese%20Language/Journey%20to%20the%20West-The%20Demons%20Strike%20Back%20%282017%29%201080p%20%5BDual%20Audio%5D/Journey%20to%20the%20West%202%20%282017%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BChinese%205.1%5D%20-mkvC.mkv","1080p","3.3 GB"]],"437600":[[2,"/DHAKA-FLIX-7/English%20Movies/%282016%29/Gorenos%20%282016%29%20720p%20WEBRip/Gorenos.2016.720p.WEB-DL.650MB.MkvCage.mkv","720p","652 MB"]],"442000":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282017%29/Angamaly%20Diaries%20%282017%29%20720p%20%5BDual%20Audio%5D/Angamaly%20Diaries%20%282017%29%20720p%20UNCUT%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%20DD2.0%2BMalayalam%202.0%5D.mkv","720p","1.32 GB"],[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2017/Angamaly%20Diaries%20%282017%29%20720p%20%28Malayalam%29/Angamaly.Diaries.2017.720p.BRRip.MkvCage.mkv","720p","1.15 GB"]],"443700":[[2,"/DHAKA-FLIX-7/English%20Movies/%282017%29/Altitude%20%282017%29%20720p%20%5BDual%20Audio%5D/Altitude%20%282017%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%202.0%5D%20-MsMod.mkv","720p","791 MB"]],"444000":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282018%29/Love%20Sonia%20%282018%29%201080p/Love%20Sonia%20%282018%29%20Hindi%201080p%20AMZN%20WEBRip%20x265%20HEVC%2010bit%20AC3%205.1%20ESub%20-Bandi.mkv","1080p","3.82 GB"]],"447200":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282018%29%201080p/Skyscraper%20%282018%29%201080p/Hon3yHD.net%20-%20Skyscraper.2018.1080p.BluRay.x264.DTS.-.Hon3yHD.mkv","1080p","3.05 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282018%29/Skyscraper%20%282018%29%20720p%20%5BDual%20Audio%5D/Skyscraper%20%282018%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%202.0%5D%20-%20SunGeorge.mkv","720p","1.31 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282018%29/Skyscraper%20%282018%29%20720p%20%5BDual%20Audio%5D/Skyscraper.2018.720p.BRRip.x264.MkvCage.ws.mkv","720p","952 MB"]],"449700":[[2,"/DHAKA-FLIX-7/English%20Movies/%282017%29/My%20Pet%20Dinosaur%20%282017%29%20720p/My.Pet.Dinosaur.2017.720p.BRRip.900MB.MkvCage.mkv","720p","900 MB"]],"450100":[[2,"/DHAKA-FLIX-7/English%20Movies/%282017%29/The%20Holly%20Kane%20Experiment%20%282017%29%20720p%20WEBRip/The.Holly.Kane.Experiment.2017.720p.WEB-DL.800MB.MkvCage.mkv","720p","802 MB"]],"452400":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Chinese%20Language/Our%20Time%20Will%20Come%20%282017%29%20720p%20%28China%29/Our.Time.Will.Come.2017.Chinese.720p.BluRay.x264.ESub-Mkvking.mkv","720p","1 GB"]],"465100":[[2,"/DHAKA-FLIX-7/English%20Movies/%282016%29/Heroes%20Don%27t%20Come%20Home%20%282016%29%20720p%20WEBRip/Heroes.Dont.Come.Home.2016.720p.WEB-DL.850MB.MkvCage.mkv","720p","852 MB"]],"472500":[[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/End%20of%20Sentence%20%282019%29%20720p/End.of.Sentence.2019.720p.BluRay.800MB.x264-GalaxyRG.mkv","720p","795 MB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/End%20of%20Sentence%20%282019%29%20720p%20WEBRip/End.of.Sentence.2020.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"478100":[[2,"/DHAKA-FLIX-7/English%20Movies/%282018%29/The%20Most%20Assassinated%20Woman%20in%20the%20World%20%282018%29%20720p%20WEBRip/The.Most.Assassinated.Woman.in.the.World.2018.720p.NF.WEB-DL.MkvCage.ws.mkv","720p","805 MB"]],"478200":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282017%29/Annadurai%20%282017%29%201080p%20%5BDual%20Audio%5D/Annadurai%20%282017%29%20UNCUT%201080p%20WEBRip%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%20DD2.0%2BTamil%202.0%5D%20-DMV.mkv","1080p","2.58 GB"]],"480100":[[2,"/DHAKA-FLIX-7/English%20Movies/%282018%29/Nightmare%20Cinema%20%282018%29%20720p/Nightmare.Cinema.2018.720p.BluRay.800MB.x264-GalaxyRG.mkv","720p","798 MB"]],"482900":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282018%29/Zoo%20%282018%29%20720p/Zoo%20%282018%29%20Hindi%20720p%20HDRip%20x264%20AAC%20ESub%20%5BMovCr%5D.mkv","720p","879 MB"]],"490000":[[2,"/DHAKA-FLIX-7/English%20Movies/%282018%29/We%20the%20Animals%20%282018%29%20720p%20WEBRip/We.The.Animal.2018.720p.AMZN.WEB-DL.MkvCage.ws.mkv","720p","753 MB"]],"493900":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/German%20Language/303%20%282018%29%20720p%20%28Germany%29/303.2018.720p.BRRip.x264.MkvCage.ws.mkv","720p","1.26 GB"]],"500500":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282018%29/Inttelligent%20%282018%29%20720p%20%5BDual%20Audio%5D/Inttelligent%20%282018%29%20UNCUT%20720p%20HDRip%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%20DD2.0%2BTelugu%202.0%5D.mkv","720p","1.3 GB"]],"505600":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282019%29%201080p/Booksmart%20%282019%29%201080p/Booksmart.2019.1080p.BRRip.x264.6CH-MkvCage.com.mkv","1080p","2 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/Booksmart%20%282019%29%20720p/Booksmart.2019.720p.BRRip.x264-MkvCage.com.mkv","720p","952 MB"]],"506600":[[2,"/DHAKA-FLIX-7/English%20Movies/%282018%29/Deadly%20Still%20%282018%29%20720p/Deadly.Still.2018.DUBBED.720p.BluRay.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"512200":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282019%29%201080p/Jumanji-The%20Next%20Level%20%282019%29%201080p%20%5BDual%20Audio%5D/Jumanji%20The%20Next%20Level%20%282019%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-MsHeist.mkv","1080p","3.91 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/Jumanji-The%20Next%20Level%20%282019%29%20720p%20%5BDual%20Audio%5D/Jumanji-The%20Next%20Level%20%282019%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-%20mkvC.mkv","720p","1.23 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/Jumanji-The%20Next%20Level%20%282019%29%20720p%20%5BDual%20Audio%5D/Jumanji-The%20Next%20Level%20%282019%29%20720p%20BluRay%20x265%20HEVC%20MSubs%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-%20LOKiHD.mkv","720p","1.25 GB"]],"514700":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282017%29/Tarak%20%282017%29%20720p%20%5BDual%20Audio%5D/Tarak%20%282017%29%20720p%20UNCUT%20HDRip%20x264%20Eng%20Subs%20%5BDual%20Audio%5D%5BHindi%20DD%202.0%2BKannada%202.0%5D.mkv","720p","1.62 GB"]],"516700":[[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/Gundala%20%282019%29%20720p/Gundala.2019.DUBBED.720p.BluRay.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"520900":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282019%29%201080p/The%20Personal%20History%20of%20David%20Copperfield%20%282019%29%201080p/The.Personal.History.of.David.Copperfield.2019.1080p.BluRay.x264.DD5.1.ESub-GalaxyRG.mkv","1080p","1.4 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/The%20Personal%20History%20of%20David%20Copperfield%20%282019%29%20720p/The.Personal.History.of.David.Copperfield.2019.720p.BluRay.800MB.x264-GalaxyRG.mkv","720p","798 MB"]],"525600":[[2,"/DHAKA-FLIX-7/Kolkata%20Bangla%20Movies/%282018%29/Raja%20Rani%20Raji%20%282018%29%20720p%20HDTV/Raja%20Rani%20Raji%20%282018%29%20Bengali%20Movie%20720p%20HDTVRip%20Movcr.mp4","720p","1.32 GB"]],"527400":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/Come%20Away%20%282020%29%20720p/Come.Away.2020.720p.BluRay.800MB.x264-GalaxyRG.mkv","720p","863 MB"]],"528100":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%281995%29%20%26%20Before/Dushman%20Devta%20%281991%29%201080p/Dushman%20Devta%201991%20WebRip%201080p%20Hindi%20AAC%202.0%20x264%20-%20mkvCinemas.mkv","1080p","3.87 GB"]],"541100":[[2,"/DHAKA-FLIX-7/English%20Movies/%282018%29/Thriller%20%282018%29%20720p%20WEBRip/Thriller.2018.720p.WEB-DL.x264-MkvCage.ws.mkv","720p","702 MB"]],"552900":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282018%29/Johnny%20Johnny%20Yes%20Papa%20%282018%29%20720p%20%5BDual%20Audio%5D/Johnny%20Johnny%20Yes%20Papa%20%282018%29%20720p%20UNCUT%20HDRip%20%5BDual%20Audio%5D%5BHindi%20DD2.0%2BKannada%20DD5.1%5D.mkv","720p","1.61 GB"]],"553600":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282019%29/Promare%20%282019%29%20720p%20%5BDual%20Audio%5D/Promare%20%282019%29%20720p%20BD%20Dual%20Audio%20HEVC%20%5BMarshall%5D.mkv","720p","886 MB"]],"554600":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282019%29/Uri-The%20Surgical%20Strike%20%282019%29%201080p/Uri%20The%20Surgical%20Strike%20%282019%29%20Hindi%201080p%20BluRay%20x265%20HEVC%2010bit%20DD5.1%20ESub%20-%20HDHub4u.mkv","1080p","1.78 GB"]],"572000":[[2,"/DHAKA-FLIX-7/English%20Movies/%282018%29/The%20Demonologist%20%282018%29%20720p%20WEBRip/The.Demonologist.2018.720p.WEB-DL.MkvCage.ws.mkv","720p","802 MB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/The%20Demonologist%20%282019%29%20720p%20WEBRip/The.Demonologist.2018.720p.AMZN.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"572400":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/Don%27t%20Tell%20a%20Soul%20%282020%29%20720p%20WEBRip/Dont.Tell.a.Soul.2020.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"580600":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282019%29/Astro%20Kid%20%282019%29%20720p/Astro.Kid.2019.720p.BluRay.x264-%5BYTS.LT%5D.mp4","720p","794 MB"],[0,"/DHAKA-FLIX-14/Animation%20Movies%20%281080p%29/Astro%20Kid%20%282019%29%201080p/Astro.Kid.2019.1080p.BluRay.x264-%5BYTS.LT%5D.mp4","1080p","1.42 GB"]],"581600":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282020%29%201080p/Spenser%20Confidential%20%282020%29%201080p%20NF/Spenser%20Confidential%20%282020%29%201080p%20NF-WEB%20x265%20HEVC%2010bit%20AAC%205.1%20MSubs-PSA.mkv","1080p","1.54 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/Spenser%20Confidential%20%282020%29%20720p%20WEBRip/Spenser.Confidential.2020.720p.NF.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"589200":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2019/Chikati%20Gadilo%20Chithakotudu%20%282019%29%20720p%20%28Telugu%29/Chikati%20Gadilo%20Chithakotudu%20%282019%29%20Telugu%20Proper%20720p%20HDRip%20x264%20DD5.1%20ESub%20-%20MovCr.mkv","720p","1.41 GB"]],"591900":[[2,"/DHAKA-FLIX-7/Kolkata%20Bangla%20Movies/%282017%29/Chhaya%20O%20Chhobi%20%282017%29%201080p/Chhaya%20O%20Chhobi%20%282017%29%20Bengali%201080p%20WEBRip%20x265%20HEVC%2010bit%20AC3%20%5Bshadow%5D.mkv","1080p","2.14 GB"]],"605900":[[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/Schemers%20%282019%29%20720p%20WEBRip/Schemers.2019.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"606400":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Korean%20Language/The%20Point%20Men%20%282023%29%201080p%20%5BDual%20Audio%5D/The%20Point%20Men%20%282023%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BKorean%205.1%5D%20-mkvC.mkv","1080p","2.17 GB"]],"607100":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282019%29/Hippi%20%282019%29%20720p%20%5BDual%20Audio%5D/Hippi%20%282019%29%20UNCUT%20720p%20WEBRip%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BTelugu%202.0%5D%20-DMV.mkv","720p","1.33 GB"]],"607300":[[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/Purge%20of%20Kingdoms-The%20Unauthorized%20Game%20of%20Thrones%20Parody%20%282019%29%20720p%20WEBRip/Purge.Of.Kingdoms.2019.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","798 MB"]],"613200":[[0,"/DHAKA-FLIX-14/Animation%20Movies%20%281080p%29/The%20King%27s%20Avatar-For%20the%20Glory%20%282019%29%201080p/The%20Kings%20Avatar%20For%20the%20Glory%20%282019%29%20Japanese%201080p%20BluRay%20x265%20HEVC%2010bit%20ESub-krome.mkv","1080p","978 MB"]],"614200":[[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/Eat%20Brains%20Love%20%282019%29%20720p%20WEBRip/Eat.Brains.Love.2019.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"619600":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2019/Under%20World%20%282019%29%20720p%20%28Malayalam%29/Under%20World%20%282019%29%20Malayalam%20Proper%20720p%20HDRip%20x264%20DD5.1%20ESub%20-%20TRockers.mkv","720p","1.43 GB"]],"621300":[[2,"/DHAKA-FLIX-7/English%20Movies/%282018%29/Pretty%20Little%20Stalker%20%282018%29%20720p%20WEBRip/Pretty.Little.Stalker.2018.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"626300":[[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/Random%20Acts%20of%20Christmas%20%282019%29%20720p%20WEBRip/Random.Acts.of.Christmas.2019.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"628900":[[2,"/DHAKA-FLIX-7/English%20Movies/%282022%29/The%20Contractor%20%282022%29%20720p%20%5BDual%20Audio%5D/The%20Contractor%20%282022%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.07 GB"]],"630900":[[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/A%20Godwink%20Christmas-Meant%20for%20Love%20%282019%29%20720p%20HDTV/A.Godwink.Christmas.Meant.for.Love.2019.720p.HDTV.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"636800":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/Hawk%20and%20Rev-Vampire%20Slayers%20%282020%29%20720p%20WEBRip/Hawk.and.Rev.Vampire.Slayers.2020.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"641300":[[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/Trick%20or%20Treat%20%282019%29%20720p%20WEBRip/Trick.Or.Treat.2019.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"644100":[[2,"/DHAKA-FLIX-7/English%20Movies/%282022%29/As%20They%20Made%20Us%20%282022%29%20720p%20WEBRip/As.They.Made.Us.2022.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"653300":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%281998%29/Sham%20Ghansham%20%281998%29%20720p/Sham%20Ghansham%201998%20WebRip%20720p%20Hindi%20AAC%202.0%20x264%20ESub%20-%20mkvCinemas.mkv","720p","1.44 GB"]],"658400":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/Lemonheads%20%282020%29%20720p%20WEBRip/Lemonheads.2020.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"660300":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282019%29/Love%20Shots%20%282019%29%20720p/Love%20Shots%202019%20WebRip%20720p%20Hindi%20AAC%202.0%20x264%20-%20mkvCinemas.mkv","720p","902 MB"]],"663300":[[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/City%20of%20Trees%20%282019%29%20720p%20WEBRip/City.of.Trees.2019.720p.AMZN.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"664300":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/Shiva%20Baby%20%282020%29%20720p/Shiva.Baby.2020.720p.BluRay.800MB.x264-GalaxyRG.mkv","720p","851 MB"]],"669400":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/Here%20Before%20%282021%29%20720p%20WEBRip/Here.Before.2021.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"679000":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/The%20Dark%20End%20of%20the%20Street%20%282020%29%20720p%20WEBRip/The.Dark.End.of.the.Street.2020.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"691100":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/Ten%20Minutes%20to%20Midnight%20%282020%29%20720p%20WEBRip/Ten.Minutes.to.Midnight.2020.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"692900":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2020/Veembu%20%282020%29%20720p%20%28Malayalam%29/Veembu%20%282020%29%20Malayalam%20720p%20WEB-DL%20x264%20AVC%20AAC%20-1TMV.mp4","720p","1.39 GB"]],"693900":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Korean%20Language/Bodyguard%20%282020%29%20720p%20AMZN%20%5BDual%20Audio%5D/Bodyguard%20%282020%29%20720p%20AMZN-WEB%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BKorean%202.0%5D%20-mkvC.mkv","720p","825 MB"]],"718100":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282020%29/The%20Swan%20Princess-A%20Royal%20Wedding%20%282020%29%20720p%20WEBRip/The.Swan.Princess.A.Royal.Wedding.2020.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"718400":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/The%20Vanished%20%282020%29%20720p%20WEBRip/The.Vanished.2020.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","798 MB"]],"721400":[[2,"/DHAKA-FLIX-7/Kolkata%20Bangla%20Movies/%282010%29/Thana%20Theke%20Aschi%20%282010%29/thana-theke-aschi-megabangla.mkv","HD","400 MB"]],"728300":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/Odd%20Man%20Rush%20%282020%29%20720p%20WEBRip/Odd.Man.Rush.2020.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"729700":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282022%29/Raksha%20Bandhan%20%282022%29%201080p/Raksha%20Bandhan%20%282022%29%20Hindi%201080p%20Zee5%20WEBRip%20x264%20DD5.1%20ESub%20-%20mkvCinemas.mkv","1080p","2.91 GB"]],"737900":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2020/2%20States%20%282020%29%20720p%20%28Malayalam%29/2%20States%20%282020%29%20Malayalam%20Proper%20720p%20WEB-DL%20AVC%20x264%20AAC%20ESub%20-4MR.mkv","720p","1.44 GB"]],"746600":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/Pistolera%20%282020%29%20720p/Pistolera.2020.720p.BluRay.800MB.x264-GalaxyRG.mkv","720p","861 MB"]],"750600":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/Reboot%20Camp%20%282020%29%20720p%20WEBRip/Reboot.Camp.2020.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"752100":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/The%20Haunting%20at%20Death%20Valley%20Junction%20%282020%29%20720p%20WEBRip/The.Haunting.at.Death.Valley.Junction.2020.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"752500":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/House%20of%20Shadows%20%282020%29%20720p%20WEBRip/House.of.Shadows.2020.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"755200":[[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/When%20the%20Fever%20Breaks%20%282019%29%20720p%20WEBRip/When.the.Fever.Breaks.2019.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"766900":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282020%29/Fukrey%20Boyzzz-Space%20Mein%20Fukrapanti%20%282020%29%20720p/Fukrey%20Boyzzz-Space%20Mein%20Fukrapanti%20%282020%29%20Hindi%20720p%20WEBRip%20x264%20AAC%202.0%20ESub%20-%20mkvCinemas.mkv","720p","664 MB"]],"775400":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/A%20Banquet%20%282021%29%20720p/A.Banquet.2021.720p.BluRay.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"779000":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/The%20Wedding%20Ring%20%282021%29%20720p%20WEBRip/The.Wedding.Ring.2021.720p.AMZN.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"782100":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/The%20Wrong%20Real%20Estate%20Agent%20%282021%29%20720p%20WEBRip/The.Wrong.Real.Estate.Agent.2021.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"784800":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/The%20Devil%20in%20the%20Room%20%282020%29%20720p%20WEBRip/The.Devil.In.The.Room.2020.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","795 MB"]],"787000":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/The%20Evil%20Twin%20%282021%29%20720p%20WEBRip/The.Evil.Twin.2021.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"806900":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Korean%20Language/Twenty%20Hacker%20%282021%29%20720p%20WEBRip/Twenty.Hacker.2021.Korean.720p.WEBRip.x264.ESub-Mkvking.mkv","720p","947 MB"]],"807700":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/Lights%2C%20Camera%2C%20Romance%20%282021%29%20720p%20WEBRip/Lights.Camera.Romance.2021.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"814800":[[2,"/DHAKA-FLIX-7/English%20Movies/%282022%29/Goodnight%20Mommy%20%282022%29%20720p%20AMZN%20%5BDual%20Audio%5D/Goodnight%20Mommy%20%282022%29%20720p%20AMZN-WEB%20x264%20MSubs%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","981 MB"]],"814900":[[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/Manipulated%20%282019%29%20720p%20WEBRip/Manipulated.2019.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"828900":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282022%29/Aqua%20Teen%20Forever-Plantasm%20%282022%29%20720p%20WEBRip/Aqua.Teen.Forever.Plantasm.2022.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"829400":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/Psych%203-This%20Is%20Gus%20%282021%29%20720p%20WEBRip/Psych.3.This.is.Gus.2021.720p.PCOK.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"833200":[[2,"/DHAKA-FLIX-7/English%20Movies/%282022%29/Tethered%20%282022%29%20720p%20WEBRip/Tethered.2022.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"834500":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/Trippin%27%20with%20the%20Kandasamys%20%282021%29%20720p%20NF%20%5BDual%20Audio%5D/Trippin%27%20with%20the%20Kandasamys%20%282021%29%20720p%20NF-WEB%20x264%20MSubs%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","966 MB"]],"842500":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/See%20You%20Next%20Christmas%20%282021%29%20720p%20WEBRip/See.You.Next.Christmas.2021.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"843900":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Norwegian%20Language/Clue-Malteserg%C3%A5ten%20%282021%29%20720p%20WEBRip%20%28Norway%29/Clue.Maltesergaaten.2021.NORWEGIAN.720p.WEBRip.x264.MSubs-GalaxyRG.mkv","720p","797 MB"]],"849800":[[2,"/DHAKA-FLIX-7/English%20Movies/%282022%29/Donkeyhead%20%282022%29%20720p%20WEBRip/Donkeyhead.2022.720p.NF.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"851700":[[2,"/DHAKA-FLIX-7/Kolkata%20Bangla%20Movies/%282021%29/Ajob%20Premer%20Golpo%20%282021%29%201080p/Ajob%20Premer%20Golpo%20%282021%29%20Bengali%201080p%20WEBRip%20x264%20AAC%20ESub%20-SmHD.mkv","1080p","2.1 GB"]],"855400":[[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/227.%20Jai%20Bhim%20%282021%29%201080p/Jai%20Bhim%20%282021%29%20Hindi%20Dubbed%201080p%20AMZN-WEB%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-DMV.mkv","1080p","2.22 GB"],[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282021%29/Jai%20Bhim%20%282021%29%201080p%20%5BDual%20Audio%5D/Jai%20Bhim%20%282021%29%201080p%20AMZN%20WEB-DL%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BTamil%20DD5.1%5D%20-HDHub.mkv","1080p","3.23 GB"]],"856400":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/French%20Language/I%20and%20the%20Stupid%20Boy%20%282021%29%20720p%20WEBRip%20%5BSHORT%5D%20%28France%29/I.and.the.Stupid.Boy.2021.FRENCH.720p.WEBRip.x264.ESub-GalaxyRG.mkv","720p","395 MB"]],"862500":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/He%20Played%20Me%20%282021%29%20720p%20WEBRip/He.Played.Me.2021.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"874300":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282021%29/South%20Park-Post%20Covid%20-%20The%20Return%20of%20Covid%20%282021%29%20720p%20WEBRip/South.Park.Post.Covid.Covid.Returns.2021.720p.AMZN.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"879600":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/The%20Black%20Book%20%282021%29%20720p%20WEBRip/The.Black.Book.2021.720p.AMZN.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"884000":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2021/Oh%20Manapenne%20%282021%29%201080p%20%28Tamil%29/Oh%20Manapenne%20%282021%29%20Tamil%201080p%20WEBRip%20x265%20HEVC%2010bit%20DD5.1%20ESub%20-1TMV.mkv","1080p","1.48 GB"]],"894200":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2023/Devil%20%282023%29%201080p%20%28Telugu%29/Devil%20%282023%29%20Telugu%201080p%20AMZN%20WEBRip%20x265%20HEVC%2010bit%20DD5.1%20ESub%20-1TMV.mkv","1080p","1.41 GB"]],"917300":[[2,"/DHAKA-FLIX-7/English%20Movies/%282022%29/The%20Surprise%20Visit%20%282022%29%20720p%20WEBRip/The.Surprise.Visit.2022.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"926900":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282023%29/Thalainagaram%202%20%282023%29%20720p%20%5BDual%20Audio%5D/Thalainagaram%202%20%282023%29%20UNCUT%20720p%20WEBRip%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BTamil%205.1%5D%20-DMV.mkv","720p","1.34 GB"]],"930600":[[2,"/DHAKA-FLIX-7/English%20Movies/%282024%29/The%20Deliverance%20%282024%29%20720p%20NF%20%5BDual%20Audio%5D/The%20Deliverance%20%282024%29%20720p%20NF-WEB%20x264%20MSubs%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.17 GB"]],"936000":[[2,"/DHAKA-FLIX-7/Kolkata%20Bangla%20Movies/%282011%29/Gosain%20Baganer%20Bhoot%20%5B2011%5D/Gosain%20Baganer%20Bhoot%20%282011%29%20DVDrip.mkv","HD","403 MB"],[2,"/DHAKA-FLIX-7/Kolkata%20Bangla%20Movies/%282012%29/Gosain%20Baganer%20Bhoot%20%282012%29%20DvD/Gosain%20Baganer%20Bhoot%20%282011%29%20DvDRip%20400MB%20%5BDoridro.com%5D.mkv","HD","403 MB"]],"938600":[[2,"/DHAKA-FLIX-7/English%20Movies/%282022%29/Attachment%20%282022%29%20720p%20WEBRip/Attachment.2022.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"949400":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/The%20Mother%20the%20Son%20the%20Rat%20and%20the%20Gun%20%282021%29%20720p%20WEBRip/The.Mother.the.Son.the.Rat.and.the.Gun.2021.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"960700":[[2,"/DHAKA-FLIX-7/English%20Movies/%282022%29/Fullmetal%20Alchemist-The%20Revenge%20of%20Scar%20%282022%29%20720p%20NF%20%5BDual%20Audio%5D/Fullmetal%20Alchemist%20the%20Revenge%20of%20Scar%20%282022%29%20720p%20NF-WEB%20x264%20MSubs%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.3 GB"],[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Japanese%20Language/Fullmetal%20Alchemist-The%20Revenge%20of%20Scar%20%282022%29%201080p%20NF%20%5BMulti%20Audio%5D/Fullmetal%20Alchemist%20the%20Revenge%20of%20Scar%20%282022%29%201080p%20NF-WEB%20x264%20MSubs%20%5BMulti%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%2BJapanese%205.1%5D%20-MVerse.mkv","1080p","2.87 GB"]],"969900":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Chinese%20Language/Blind%20War%20%282022%29%201080p%20WEBRip%20%28China%29/Blind.War.2022.CHINESE.1080p.WEB-DL.x264.MSubs-Mkvking.mkv","1080p","1.19 GB"]],"984500":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282024%29/UI%20%282024%29%201080p%20HDRip%20%28Hindi%20Dubbed%29/UI%20%282024%29%20Hindi%20Dubbed%201080p%20HDRip%20x264%20AAC%20-%20mkvCinemas.mkv","1080p","2.47 GB"],[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282024%29/UI%20%282024%29%201080p%20HDRip%20%28Hindi%20Dubbed%29/UI%20%282024%29%20Hindi%20Dubbed%201080p%20HDRip%20x265%20HEVC%2010bit%20AAC%20-%20HDHub4u.mkv","1080p","1.56 GB"]],"987400":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282025%29/Aztec%20Batman-Clash%20of%20Empires%20%282025%29%20720p%20AMZN%20%5BDual%20Audio%5D/Aztec%20Batman%20Clash%20of%20Empires%20%282025%29%20720p%20AMZN-WEB%20x264%20ESub%20%5BDual%20Audio%5D%5BEnglish%205.1%2BSpanish%205.1%5D%20-MsMod.mkv","720p","807 MB"],[0,"/DHAKA-FLIX-14/Animation%20Movies%20%281080p%29/Aztec%20Batman-Clash%20of%20Empires%20%282025%29%201080p%20AMZN%20%5BDual%20Audio%5D/Aztec%20Batman%20Clash%20of%20Empires%20%282025%29%201080p%20AMZN-WEB%20x265%20HEVC%20MSubs%20%5BDual%20Audio%5D%5BSpanish%205.1%2BEnglish%205.1%5D%20-PSA.mkv","1080p","846 MB"]],"995900":[[2,"/DHAKA-FLIX-7/English%20Movies/%282022%29/Burden%20%282022%29%20720p%20WEBRip/Burden.2022.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"1001500":[[2,"/DHAKA-FLIX-7/English%20Movies/%282023%29/The%20Starling%20Girl%20%282023%29%20720p%20WEBRip/The.Starling.Girl.2023.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"1010600":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282024%29%201080p/The%20Strangers-Chapter%201%20%282024%29%201080p%20AMZN/The%20Strangers%20Chapter%201%20%282024%29%201080p%20AMZN-WEB%20x265%20HEVC%2010bit%20AAC%205.1%20MSubs-PSA.mkv","1080p","1.2 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282024%29/The%20Strangers-Chapter%201%20%282024%29%20720p%20%5BDual%20Audio%5D/The%20Strangers%20Chapter%201%20%282024%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","968 MB"]],"1055600":[[2,"/DHAKA-FLIX-7/English%20Movies/%282023%29/One%20Year%20Off%20%282023%29%20720p%20WEBRip/One.Year.Off.2023.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"1077600":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Japanese%20Language/Baby%20Assassins-2%20Babies%20%282023%29%20720p%20%28Japan%29/Baby.Assassins.2.Babies.2023.Japanese.720p.BluRay.x264.MSubs-Pahe.mkv","720p","951 MB"]],"1078600":[[2,"/DHAKA-FLIX-7/English%20Movies/%282025%29/Marked%20Men-Rule%20%2B%20Shaw%20%282025%29%20720p%20AMZN%20%5BDual%20Audio%5D/Marked%20Men%20Rule%20Shaw%20%282025%29%20720p%20AMZN-WEB%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-mkvC.mkv","720p","994 MB"]],"1097000":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282024%29/Lubber%20Pandhu%20%282024%29%201080p%20%5BDual%20Audio%5D/Lubber%20Pandhu%20%282024%29%20UNCUT%201080p%20WEBRip%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BTamil%205.1%5D%20-mkvC.mkv","1080p","2.92 GB"]],"1147800":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282026%29/The%20Rise%20of%20Ashoka%20%282026%29%20720p%20%5BDual%20Audio%5D/The%20Rise%20of%20Ashoka%20%282026%29%20UNCUT%20720p%20WEBRip%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BKannada%205.1%5D%20-HDHub.mkv","720p","1.19 GB"]],"1245700":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282024%29/Sector%2036%20%282024%29%201080p/Sector%2036%20%282024%29%20Hindi%201080p%20NF%20WEBRip%20x264%20DD5.1%20MSubs%20-%20mkvCinemas.mkv","1080p","2.36 GB"]],"1247000":[[2,"/DHAKA-FLIX-7/English%20Movies/%282023%29/Rust%20Road%20%282023%29%20720p%20AMZN%20%5BDual%20Audio%5D/Rust%20Road%20%282023%29%20720p%20AMZN-WEB%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-MsMod.mkv","720p","1.07 GB"]],"1253000":[[2,"/DHAKA-FLIX-7/English%20Movies/%282025%29/Deathstalker%20%282025%29%20720p%20WEBRip/Deathstalker.2025.720p.WEB-DL.x264.ESub-MsMod.mkv","720p","832 MB"]],"1264800":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282024%29/Savi%20%282024%29%201080p/Savi%20%282024%29%20Hindi%201080p%20NF%20WEBRip%20x264%20DD5.1%20MSubs%20-%20mkvCinemas.mkv","1080p","2.34 GB"]],"1277400":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282024%29/Appu%20%282024%29%20720p%20BMS%20%5BDual%20Audio%5D/Appu%20%282024%29%20720p%20BMS-WEB%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","977 MB"]],"1280300":[[2,"/DHAKA-FLIX-7/English%20Movies/%282026%29/The%20Whistler%20%282026%29%20720p%20WEBRip/The.Whistler.2026.720p.WEB-DL.x264.ESub-MsMod.mkv","720p","763 MB"]],"1293900":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282024%29/Love%20Me%20If%20You%20Dare%20%282024%29%20720p%20%5BDual%20Audio%5D/Love%20Me%20if%20You%20Dare%20%282024%29%20UNCUT%20720p%20WEBRip%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BTelugu%202.0%5D%20-DMV.mkv","720p","1.3 GB"]],"1295400":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Danish%20Language/The%20Last%20Viking%20%282025%29%201080p%20AMZN%20%28Denmark%29/The%20Last%20Viking%20%282025%29%20Danish%201080p%20AMZN-WEB%20x265%20HEVC%2010bit%20AAC%205.1%20MSubs-BONE.mkv","1080p","1.54 GB"]],"1306400":[[2,"/DHAKA-FLIX-7/English%20Movies/%282025%29/Merrily%20We%20Roll%20Along%20%282025%29%20720p%20WEBRip/Merrily.We.Roll.Along.2025.720p.WEB-DL.x264.ESub-MsMod.mkv","720p","1.2 GB"]],"1333100":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282024%29/Attack%20on%20Titan%20the%20Movie-The%20Last%20Attack%20%282024%29%20720p%20WEBRip/Attack.on.Titan.The.Last.Attack.2024.Japanese.720p.WEB-DL.x264.ESub-MsMod.mkv","720p","1.14 GB"]],"1390300":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282026%29%201080p/Over%20Your%20Dead%20Body%20%282026%29%201080p%20AMZN%20%5BDual%20Audio%5D/Over%20Your%20Dead%20Body%20%282026%29%201080p%20AMZN-WEB%20x265%20HEVC%20MSubs%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-MsMod.mkv","1080p","1.86 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282026%29/Over%20Your%20Dead%20Body%20%282026%29%20720p%20AMZN%20%5BDual%20Audio%5D/Over%20Your%20Dead%20Body%20%282026%29%20720p%20AMZN-WEB%20x264%20MSubs%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-MsMod.mkv","720p","962 MB"]],"1440700":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282025%29/Little%20Hearts%20%282025%29%201080p%20%5BDual%20Audio%5D/Little%20Hearts%20%282025%29%20UNCUT%201080p%20WEBRip%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BTelugu%205.1%5D%20-DMV.mkv","1080p","2.59 GB"],[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2025/Little%20Hearts%20%282025%29%201080p%20%28Telugu%29/Little%20Hearts%20%282025%29%20Telugu%201080p%20WEBRip%20x265%20HEVC%2010bit%20DD5.1%20ESub%20-1TMV.mkv","1080p","1.52 GB"]],"1458300":[[2,"/DHAKA-FLIX-7/English%20Movies/%282026%29/The%20Mosquito%20Bowl%20%282026%29%20720p%20NF%20%5BDual%20Audio%5D/The%20Mosquito%20Bowl%20%282026%29%20720p%20DS4K%20NF-WEB%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-HDHub.mkv","720p","1.27 GB"]],"1618200":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282026%29/The%20Dark%20Heaven%20%282026%29%201080p%20%5BDual%20Audio%5D/The%20Dark%20Heaven%20%282026%29%20UNCUT%201080p%20WEBRip%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BTamil%202.0%5D%20-HDHub.mkv","1080p","2.06 GB"]],"1704200":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282026%29/Hail%20Mary%20%282026%29%20720p/Hail%20Mary%20%282026%29%20UNCUT%20720p%20DS4K%20WEBRip%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BMalayalam%205.1%5D%20-HDHub.mkv","720p","1.47 GB"]],"1757100":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/Don%27t%20Look%20Deeper%20%282020%29%20720p%20WEBRip/Dont.Look.Deeper.2020.720p.AMZN.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]]}', "m/01.json": true, "m/02.json": true, "m/03.json": true, "m/04.json": true, "m/05.json": true, "m/06.json": '{"6":[[2,"/DHAKA-FLIX-7/English%20Movies/%281960-1994%29/Judgment%20Night%20%281993%29%20720p%20%5BDual%20Audio%5D/Judgment%20Night%20%281993%29%20REM%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.13 GB"]],"106":[[2,"/DHAKA-FLIX-7/English%20Movies/%281960-1994%29/Predator%20%281987%29%20720p%20%5BDual%20Audio%5D/Predator%20%281987%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%202.0%5D%20-KartiKing.mkv","720p","1.21 GB"]],"306":[[2,"/DHAKA-FLIX-7/English%20Movies/%281960-1994%29/Beverly%20Hills%20Cop%20III%20%281994%29%20720p%20%5BDual%20Audio%5D/Beverly%20Hills%20Cop%20III%20%281994%29%20REM%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.08 GB"]],"406":[[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/223.%20La%20Haine%20%281995%29%201080p/La%20Haine%20%281995%29%20French%201080p%20BluRay%20x265%20HEVC%2010bit%20EAC3%205.1%20ESub-Bandi.mkv","1080p","5.1 GB"],[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/French%20Language/La%20Haine%20%281995%29%201080p%20%28France%29/La.Haine.1995.1080p.BluRay.x264.anoXmous_.mp4","1080p","1.59 GB"]],"606":[[2,"/DHAKA-FLIX-7/English%20Movies/%281960-1994%29/Out%20of%20Africa%20%281985%29%20720p%20%5BDual%20Audio%5D/Out%20of%20Africa%20%281985%29%20RM%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-%20mkvC.mkv","720p","1.61 GB"]],"806":[[2,"/DHAKA-FLIX-7/English%20Movies/%282006%29/The%20Omen%20%282006%29%20720p%20%5BDual%20Audio%5D/The%20Omen%20%282006%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.14 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282006%29%201080p/The%20Omen%20%282006%29%201080p%20%5BDual%20Audio%5D/The%20Omen%20%282006%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","1.89 GB"]],"1406":[[2,"/DHAKA-FLIX-7/English%20Movies/%281960-1994%29/City%20Slickers%20%281991%29%20720p/City.Slickers.1991.720p.BRRip.1GB.MkvCage.mkv","720p","1.03 GB"]],"4806":[[2,"/DHAKA-FLIX-7/English%20Movies/%281999%29/Runaway%20Bride%20%281999%29%20720p%20%5BDual%20Audio%5D/Runaway%20Bride%20%281999%29%20BluRay%20720p%20Dual%20Audio%20%5BEng-Hindi%5D%20With%20Sample~%7BDestiny%7D.mkv","720p","806 MB"]],"9406":[[2,"/DHAKA-FLIX-7/English%20Movies/%281997%29/An%20American%20Werewolf%20in%20Paris%20%281997%29%20720p%20%5BDual%20Audio%5D/An%20American%20Werewolf%20in%20Paris%20%281997%29%20REM%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.02 GB"]],"9506":[[2,"/DHAKA-FLIX-7/English%20Movies/%282003%29/Anger%20Management%20%282003%29%20720p/Anger%20Managment.2003.720p.BrRip.x264.YIFY.mp4","720p","650 MB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282003%29%201080p/Anger%20Management%20%282003%29%201080p/Anger.Management.2003.1080p.BluRay.x264.AC3-ETRG.mp4","1080p","3.99 GB"]],"9706":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Japanese%20Language/Spiral%20%281998%29%20720p%20%28Japan%29/Spiral.aka.Rasen.1998.Japanese.720p.BluRay.x264.ESub-Pahe.mkv","720p","750 MB"]],"9806":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282004%29/The%20Incredibles%20%282004%29%20720p%20%5BDual%20Audio%5D/The%20Incredibles%20%282004%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-%20mkvC.mkv","720p","1.16 GB"],[0,"/DHAKA-FLIX-14/Animation%20Movies/%282004%29/The%20Incredibles%20%282004%29%20720p%20%5BDual%20Audio%5D/The.Incredibles.2004.720p.BRRip.1GB.MkvCage.mkv","720p","1.06 GB"],[0,"/DHAKA-FLIX-14/Animation%20Movies%20%281080p%29/The%20Incredibles%20%282004%29%201080p%20%5BDual%20Audio%5D/The%20Incredibles%20%282004%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-MsHeist.mkv","1080p","2.15 GB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/232.%20The%20Incredibles%20%282004%29%201080p%20%5BDual%20Audio%5D/The%20Incredibles%20%282004%29%201080p%20BluRay%20x264%20MSubs%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","5.78 GB"]],"10306":[[2,"/DHAKA-FLIX-7/English%20Movies/%281960-1994%29/Poltergeist%20III%20%281988%29%20720p/Poltergeist.3.1988.720p.BluRay.x264.ESub-Pahe.mkv","720p","801 MB"]],"10406":[[2,"/DHAKA-FLIX-7/English%20Movies/%281960-1994%29/Encino%20Man%20%281992%29%20720p/Encino.Man.1992.720p.BluRay.x264.YIFY.mp4","720p","699 MB"]],"10706":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282001%29%201080p/Mimic%202%20%282001%29%201080p/Mimic.2.2001.1080p.BluRay.H264.AAC-RARBG.mp4","1080p","1.56 GB"]],"10806":[[2,"/DHAKA-FLIX-7/English%20Movies/%281997%29/In%20%26%20Out%20%281997%29%20720p%20WEBRip/In.and.Out.1997.720p.WEBRip.800MB.MkvCage.mkv","720p","802 MB"]],"11306":[[2,"/DHAKA-FLIX-7/English%20Movies/%281996%29/Extreme%20Measures%20%281996%29/Extreme.Measures.1996.DVDRip.%28AVC%29.mkv","HD","2.18 GB"]],"11606":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Japanese%20Language/Last%20Life%20in%20the%20Universe%20%282003%29%20%28Japanese%29/Last%20Life%20In%20the%20Universe.2003.DVDRip.mkv","HD","1.45 GB"]],"11806":[[2,"/DHAKA-FLIX-7/English%20Movies/%281960-1994%29/Beethoven%20%281992%29%20720p%20%5BDual%20Audio%5D/Beethoven%20%281992%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-mkvC.mkv","720p","854 MB"]],"11906":[[2,"/DHAKA-FLIX-7/English%20Movies/%281960-1994%29/Suspiria%20%281977%29%20720p/Suspiria.1977.720p.BluRay.H264.AAC-RARBG.mp4","720p","1.19 GB"]],"12106":[[2,"/DHAKA-FLIX-7/English%20Movies/%281995%29/The%20Quick%20and%20the%20Dead%20%281995%29%20720p%20%5BDual%20Audio%5D/The%20Quick%20and%20the%20Dead%20%281995%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.12 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%281995%29%201080p%20%26%20Before/The%20Quick%20and%20the%20Dead%20%281995%29%201080p%20%5BDual%20Audio%5D/The%20Quick%20and%20the%20Dead%20%281995%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","1.82 GB"]],"14306":[[2,"/DHAKA-FLIX-7/English%20Movies/%282008%29/Marley%20%26%20Me%20%282008%29%20720p/Marley.And.Me.2008.720p.BRRip.x264.MkvCage.ws.mkv","720p","1.01 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282008%29%201080p/Marley%20%26%20Me%20%282008%29%201080p/Marley%20%26%20Me%20%282008%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-afm72.mkv","1080p","4.47 GB"]],"14506":[[2,"/DHAKA-FLIX-7/English%20Movies/%281960-1994%29/The%20Adventures%20of%20Baron%20Munchausen%20%281988%29%20720p/The%20Adventures%20of%20Baron%20Munchausen%20%281988%29%20720p%20BluRay%20x264%20ESub-Pahe.mkv","720p","1.17 GB"]],"15706":[[2,"/DHAKA-FLIX-7/English%20Movies/%282008%29/Another%20Gay%20Sequel-Gays%20Gone%20Wild%21%20%282008%29%20720p/Another%20Gay%20Sequel%20-%20Gays%20Gone%20Wild.mp4","720p","702 MB"]],"16606":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Korean%20Language/Attack%20the%20Gas%20Station%20%281999%29%20%5BDual%20Audio%5D/Attack%20the%20Gas%20Station%20%281999%29%20DVDRip%20x264%20ESub%20%5BDual%20Audio%5D%5BKorean%2BEnglish%5D%20-HB.mkv","HD","1.69 GB"]],"17106":[[2,"/DHAKA-FLIX-7/English%20Movies/%282007%29/Numb%20%282007%29%20720p/Numb%202007%20720p%20BluRay%20x264%20AAC%20RARBG.mp4","720p","1.13 GB"]],"19506":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Japanese%20Language/Ichi%20%282008%29%20720p/Ichi.2008.720p.BRRip.1GB.MkvCage.mkv","720p","1.05 GB"]],"21506":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Japanese%20Language/Noroi-The%20Curse%20%282005%29%20%28Japan%29/Noroi-%20The%20Curse%20%282005%29%20DVDRip.mp4","HD","664 MB"]],"26506":[[2,"/DHAKA-FLIX-7/English%20Movies/%282007%29/Before%20the%20Rains%20%282007%29%20720p%20%5BDual%20Audio%5D/Before%20the%20Rains%20%282007%29%20BRrip%20720p%20x264%20Dual%20Audio%20%5BEng-Hindi%5D.mkv","720p","750 MB"],[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282007%29/Before%20the%20Rains%20%282007%29%201080p/Before%20the%20Rains%20%282007%29%20Hindi%201080p%20WEBRip%20x264%20DD2.0%20ESub%20-%20mkvCinemas.mkv","1080p","2.37 GB"]],"27906":[[2,"/DHAKA-FLIX-7/English%20Movies/%282009%29/Call%20of%20the%20Wild%20%282009%29/Call%20Of%20The%20Wild%20%5B2009%5D.avi","HD","701 MB"]],"31906":[[2,"/DHAKA-FLIX-7/English%20Movies/%281960-1994%29/The%20Beguiled%20%281971%29%20720p/The.Beguiled.1971.720p.BluRay.x264-%5BYTS.AG%5D.mp4","720p","747 MB"]],"32206":[[2,"/DHAKA-FLIX-7/English%20Movies/%282010%29/Quantum%20Apocalypse%20%282010%29/Quantum%20Apocalypse%20%282010%29.avi","HD","506 MB"]],"33206":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282008%29/Mere%20Baap%20Pehle%20Aap%20%282008%29%201080p/Mere%20Baap%20Pehle%20Aap%20%282008%29%20Hindi%201080p%20WEBRip%20x264%20DD5.1%20ESub%20-%20mkvCinemas.mkv","1080p","4.55 GB"]],"34806":[[2,"/DHAKA-FLIX-7/English%20Movies/%282010%29/The%20Back-up%20Plan%20%282010%29%20720p%20%5BDual%20Audio%5D/The%20Back-up%20Plan%20%282010%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.08 GB"]],"39106":[[0,"/DHAKA-FLIX-14/Animation%20Movies%20%281080p%29/Dragon%20Ball%20Z-Bio-Broly%20%281994%29%201080p/Dragon%20Ball%20Z%20-%20Movie%2011%20-%20Bio-Broly%20%5B1080p%5D%20%5Bx265%5D%20%5Bpseudo%5D.mkv","1080p","584 MB"]],"39206":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282007%29/Detective%20Conan-Jolly%20Roger%20in%20the%20Deep%20Azure%20%282007%29%20720p/Detective.Conan.2007.Jolly.Roger.in.the.Deep.Azure.720p.BluRay.x264.800MB-Pahe.in.mkv","720p","800 MB"]],"42006":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Chinese%20Language/Red%20Sorghum%20%281987%29%20%28China%29/Red%20Sorghum%20%281987%29%20DVDrip%20%5BFT%20BD.NET%5D.avi","HD","1.2 GB"]],"46406":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282000%29/Mission%20Kashmir%20%282000%29%201080p/Mission%20Kashmir%20%282000%29%20Hindi%201080p%20WEBRip%20x264%20DD2.0%20ESub%20-%20mkvCinemas.mkv","1080p","3.92 GB"]],"54306":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Japanese%20Language/Zatoichi%20in%20Desperation%20%281972%29%201080p%20%28Japan%29/Zatoichi%20in%20Desperation%201972%20Criterion%20%281080p%20x265%2010bit%20Tigole%29.mkv","1080p","2.3 GB"]],"62206":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282011%29%201080p/30%20Minutes%20or%20Less%20%282011%29%201080p/30%20Minutes%20or%20Less%20%282011%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-pav69.mkv","1080p","1.93 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282011%29%201080p/30%20Minutes%20or%20Less%20%282011%29%201080p/30%20Minutes%20or%20Less%20%282011%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20MSubs-Prof.mkv","1080p","4.84 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282011%29/30%20Minutes%20or%20Less%20%282011%29%20720p%20%5BDual%20Audio%5D/30%20Minutes%20or%20Less%20%282011%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-MzVerse.mkv","720p","808 MB"]],"63006":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282011%29/Dum%20Maaro%20Dum%20%282011%29%201080p/Dum%20Maaro%20Dum%20%282011%29%20Hindi%201080p%20WEBRip%20x264%20AAC%20-%20mkvCinemas.mkv","1080p","3.01 GB"]],"70006":[[2,"/DHAKA-FLIX-7/English%20Movies/%282011%29/Never%20Back%20Down%202-The%20Beatdown%20%282011%29%20480p%20%5BDual%20Audio%5D/Never%20Back%20Down%202%20The%20Beatdown%20%282011%29%20480p%20BDRip%20x264%5BDual-Audio%5D%5BEng-Hin%5D.mkv","480p","761 MB"]],"70706":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282013%29%201080p/Very%20Good%20Girls%20%282013%29%201080p/Very.Good.Girls.2013.1080p.BluRay.x264.YIFY.mp4","1080p","1.24 GB"]],"75006":[[2,"/DHAKA-FLIX-7/English%20Movies/%282011%29/Moby%20Dick%20%282011%29%20720p/Moby.Dick.2011.720p.BluRay.x264-Pahe.in.mkv","720p","1.39 GB"]],"83706":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Chinese%20Language/The%20Viral%20Factor%20%282012%29%201080p%20%28Hong%20Kong%29/The.Viral.Factor.2012.1080p.Bluray.x264.anoXmous.mp4","1080p","1.13 GB"]],"84306":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282012%29%201080p/Liberal%20Arts%20%282012%29%201080p/Liberal%20Arts%20%282012%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20MSubs-Tigole.mkv","1080p","3.14 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282012%29/Liberal%20Arts%20%282012%29%20720p/Liberal.Arts.2012.720p.BluRay.x264.ESub-MsMod.mkv","720p","700 MB"]],"105506":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2012/Grandmaster%20%282012%29%20%28Malayalam%29/GrandMaster%282012%29Malayalam%20Movie%20DVDRip%20DeathBolt.avi","HD","959 MB"]],"114606":[[2,"/DHAKA-FLIX-7/English%20Movies/%282012%29/Cockneys%20vs%20Zombies%20%282012%29%20720p/Cockneys.vs.Zombies.2012.720p.BRrip.x264.YIFY.mp4","720p","693 MB"]],"114706":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282009%29/Suno%20Na..%20Ek%20Nanhi%20Aawaz%20%282009%29/Suno%20Na%20%282009%29.avi","HD","699 MB"]],"118406":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282012%29/Naruto%20Shippuden%20the%20Movie-Road%20to%20Ninja%20%282012%29%20720p%20%5BDual%20Audio%5D/Naruto%20Shippuuden%20Movie%206-Road%20to%20Ninja%20%282012%29%20720p%20BluRay%20%5BDual%20Audio%5D%20%5BChoeyXD%5D.mkv","720p","2.17 GB"],[0,"/DHAKA-FLIX-14/Animation%20Movies%20%281080p%29/Naruto%20Shippuden%20the%20Movie%206-Road%20to%20Ninja%20%282012%29%201080p%20%5BDual%20Audio%5D/Road%20to%20Ninja%20%282012%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BEnglish%202.0%2BJapanese%205.1%5D%20-KA.mkv","1080p","921 MB"],[0,"/DHAKA-FLIX-14/Animation%20Movies%20%281080p%29/Road%20to%20Ninja-Naruto%20the%20Movie%20%282012%29%201080p/Naruto.Shippuuden.Movie.6.Road.to.Ninja.2012.BluRay.1080p.5.1CH.x264.Ganool.mkv","1080p","1.5 GB"]],"121606":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282012%29%201080p/Resolution%20%282012%29%201080p/Resolution%20%282012%29%201080p%20BluRay%20x265%20HEVC%2010bit%20EAC3%205.1%20ESub-Bandi.mkv","1080p","4.49 GB"]],"122906":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282013%29%201080p/About%20Time%20%282013%29%201080p%20%5BDual%20Audio%5D/About%20Time%20%282013%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-MsMod.mkv","1080p","2.47 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282013%29/About%20Time%20%282013%29%20720p%20%5BDual%20Audio%5D/About%20Time%20%282013%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.24 GB"]],"123506":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282012%29/Cendrillon%20au%20Far%20West%20%282012%29/Cendrillon%20au%20Far%20West%20%282012%29.avi","HD","699 MB"]],"128206":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282012%29/Shahid%20%282012%29%201080p/Shahid%20%282012%29%20Hindi%201080p%20AMZN%20WEBRip%20x265%20HEVC%2010bit%20DD5.1%20ESub%20-%20HDHub4u.mkv","1080p","1.66 GB"]],"137106":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282014%29/The%20Lego%20Movie%20%282014%29%20720p/The.Lego.Movie.2014.PROPER.720p.WEB-Dl.750MB.ShAaNiG.com.mkv","720p","751 MB"],[0,"/DHAKA-FLIX-14/Animation%20Movies%20%281080p%29/The%20Lego%20Movie%20%282014%29%201080p/The.Lego.Movie.2014.1080p.BluRay.x264.YIFY.mp4","1080p","1.44 GB"]],"188306":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282013%29/Aurangzeb%20%282013%29%201080p/Aurangzeb%20%282013%29%20Hindi%201080p%20BluRay%20x264%20DD5.1%20ESub%20-%20mkvCinemas.mkv","1080p","3.99 GB"]],"209406":[[2,"/DHAKA-FLIX-7/English%20Movies/%282013%29/The%20Right%20Kind%20of%20Wrong%20%282013%29%20720p/The.Right.Kind.of.Wrong.2013.720p.BluRay.x264.YIFY.mp4","720p","753 MB"]],"212606":[[2,"/DHAKA-FLIX-7/English%20Movies/%282013%29/1%2C000%20Times%20Good%20Night%20%282013%29%20720p/1%2C000.Times.Good.Night.2013.720p.BRRip.1GB.MkvCage.mkv","720p","1.03 GB"]],"223706":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282013%29/Boy%20and%20the%20World%20%282013%29%20720p/Boy.And.The.World.2013.720p.BluRay.x264-%5BYTS.LT%5D.mp4","720p","724 MB"]],"223806":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282013%29/John%20Day%20%282013%29%201080p/John%20Day%202013%20WebRip%201080p%20Hindi%20DD%205.1%20x264%20ESub%20-%20mkvCinemas.mkv","1080p","3.62 GB"]],"227306":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282014%29%201080p/Unbroken%20%282014%29%201080p/Unbroken%20%282014%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%207.1%20MSubs-Tigole.mkv","1080p","3.68 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282014%29/Unbroken%20%282014%29%20720p%20%5BDual%20Audio%5D/Unbroken%20%282014%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.38 GB"]],"242606":[[2,"/DHAKA-FLIX-7/English%20Movies/%282017%29/Keep%20Watching%20%282017%29%20720p%20WEBRip/Keep.Watching.2017.720p.AMZN.WEB-DL.700MB.MkvCage.mkv","720p","704 MB"]],"244506":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282014%29%201080p/Camp%20X-Ray%20%282014%29%201080p/Camp%20X-Ray%20%282014%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-PSA.mkv","1080p","1.6 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282014%29%201080p/Camp%20X-Ray%20%282014%29%201080p/Camp%20X-Ray%20%282015%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20MSubs-Tigole.mkv","1080p","3.85 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282014%29/Camp%20X-Ray%20%282014%29%20720p/Camp.X-Ray.2014.720p.BRRip.1GB.MkvCage.mkv","720p","1 GB"]],"245706":[[2,"/DHAKA-FLIX-7/English%20Movies/%282015%29/True%20Story%20%282015%29%20720p/True.Story.2015.720p.BluRay.x264.YIFY.mp4","720p","756 MB"]],"245906":[[2,"/DHAKA-FLIX-7/English%20Movies/%282014%29/She%27s%20Funny%20That%20Way%20%282014%29%20720p/Shes.Funny.That.Way.2014.720p.BluRay.x264.YIFY.mp4","720p","752 MB"]],"253306":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282014%29%201080p/Housebound%20%282014%29%201080p/Housebound%20%282014%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20MSubs-Tigole.mkv","1080p","1.94 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282014%29/Housebound%20%282014%29%20720p/Housebound.2014.720p.BluRay.x264.YIFY.mp4","720p","815 MB"]],"253406":[[2,"/DHAKA-FLIX-7/English%20Movies/%282015%29/10%2C000%20Saints%20%282015%29%20720p/10%2C000.Saints.2015.720p.BluRay.x264.YIFY.mp4","720p","808 MB"]],"263506":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282016%29/Pencil%20%282016%29%201080p%20%28Hindi%20Dubbed%29/Pencil%20%282016%29%20Hindi%20Dubbed%201080p%20WEBRip%20x264%20AAC%202.0%20-%20mkvCinemas.mkv","1080p","2.95 GB"]],"264206":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282014%29/Sulemani%20Keeda%20%282014%29%20720p/Writers%20%28Sulemani%20Keeda%29%20%282014%29%20720p%20WebHD%20x264%20AC3%20ESub%20-%20M2Tv.mkv","720p","1.44 GB"]],"267806":[[2,"/DHAKA-FLIX-7/English%20Movies/%282014%29/V.H.S%20Viral%20%282014%29%20720p/V.H.S.Viral.2014.720p.BluRay.x264.YIFY.mp4","720p","692 MB"]],"271706":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282016%29/Big%20Fish%20%26%20Begonia%20%282016%29%20720p%20WEBRip/Big.Fish.and.Begonia.2016.HC.720p.WEBrip.mkv","720p","715 MB"]],"276906":[[2,"/DHAKA-FLIX-7/English%20Movies/%282014%29/Apartment%20Troubles%20%282014%29%20720p%20WEBRip/Apartment.Troubles.2014.720p.WEB-DL.600MB.MkvCage.mkv","720p","601 MB"]],"277806":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Japanese%20Language/Say%20%27I%20Love%20You%27%20%282014%29%20720p%20%28Japan%29/Say.I.Love.You.2014.720p.BluRay.H264-SS.mkv","720p","624 MB"]],"280106":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282014%29/Naaigal%20Jaakirathai%20%282014%29%20720p%20%5BDual%20Audio%5D/Naaigal%20Jaakirathai%20%282014%29%20720p%20HDRip%20x264%20%5BDual%20Audio%5D%20%5BHindi%202.0%20%2B%20Tamil%202.0%5D%20-%20Hon3y.mkv","720p","908 MB"]],"297806":[[2,"/DHAKA-FLIX-7/English%20Movies/%282015%29/I%20Saw%20the%20Light%20%282015%29%20720p/I.Saw.The.Light.2015.720p.BluRay.x264-%5BYTS.AG%5D.mp4","720p","898 MB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282016%29/I%20Saw%20the%20Light%20%282016%29%20720p/I.Saw.the.Light.2015.720p.BRRip.1GB.MkvCage.mkv","720p","1.05 GB"]],"300706":[[2,"/DHAKA-FLIX-7/English%20Movies/%282014%29/Let%27s%20Kill%20Ward%27s%20Wife%20%282014%29%20720p/Lets.Kill.Wards.Wife.2014.720p.BluRay.x264.YIFY.mp4","720p","695 MB"]],"301606":[[2,"/DHAKA-FLIX-7/English%20Movies/%282014%29/Matthew%2018%20%282014%29%20720p%20WEBRip/Matthew.18.2014.720p.WEB-DL.750MB.MkvCage.mkv","720p","754 MB"]],"308206":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%281995%29%20%26%20Before/Kasam%20Dhande%20Ki%20%281990%29%201080p/Kasam%20Dhande%20Ki%201990%20WebRip%201080p%20Hindi%20AAC%202.0%20x264%20-%20mkvCinemas.mkv","1080p","3.58 GB"]],"308306":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282010%29/Sambo%20Siva%20Sambho%20%282010%29%20720p%20%5BDual%20Audio%5D/Shambo%20Shiva%20Shambo%20%282010%29%20x264%20720p%20HDTV%20UNCUT%20%7BDual%20Audio%7D%20%5BHindi%20DD%202.0%20%2B%20Telugu%202.0%5D.mkv","720p","1.25 GB"]],"313106":[[2,"/DHAKA-FLIX-7/English%20Movies/%282013%29/Doctor%20Who-The%20Day%20of%20the%20Doctor%20%282013%29%20720p/Doctor%20Who-The%20Day%20of%20the%20Doctor%20%282013%29.mkv","720p","618 MB"]],"316406":[[2,"/DHAKA-FLIX-7/Kolkata%20Bangla%20Movies/%282009%29/Jackpot%20%282009%29%20720p/Jackpot%20%282009%29%20Bengali%20720p%20AMZN%20WEBRip%20x264%20AAC%20-TMb.mkv","720p","1.24 GB"]],"318106":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282015%29/Hawaizaada%20%282015%29%201080p/Hawaizaada%20%282015%29%20Hindi%201080p%20AMZN%20WEBRip%20x264%20DD5.1%20ESub%20-%20mkvCinemas.mkv","1080p","3.24 GB"]],"320906":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282015%29/Orange%20Mittai%20%282015%29%20720p%20%5BDual%20Audio%5D/Orange%20Mittai%20%282015%29%20UNCUT%20720p%20WEBRip%20x264%20%5BDual%20Audio%5D%5BHindi%20DD2.0%2BTamil%202.0%5D%20-DMV.mkv","720p","1.15 GB"]],"330206":[[2,"/DHAKA-FLIX-7/English%20Movies/%282015%29/Anti-Social%20%282015%29%20720p%20WEBRip/Anti-Social.2015.720p.WEB-DL.850MB.MkvCage.mkv","720p","852 MB"]],"332506":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Thai%20Language/I%20Fine..Thank%20You%20Love%20You%20%282014%29%20720p%20WEBRip%20%28Thailand%29/I.Fine.Thank.You.Love.You.2014.720p.NF.WEB-DL.x264.850MB-Pahe.in.mkv","720p","850 MB"]],"332706":[[2,"/DHAKA-FLIX-7/English%20Movies/%282015%29/Bleeding%20Heart%20%282015%29%20720p/Bleeding%20Heart%202015%20720p%20BRRip%20650%20MB%20-%20iExTV.mp4","720p","650 MB"]],"339406":[[2,"/DHAKA-FLIX-7/English%20Movies/%282016%29/Showdown%20in%20Manila%20%282016%29%20720p%20WEBRip/Showdown.in.Manila.2016.720p.WEB-DL.650MB.MkvCage.mkv","720p","652 MB"]],"341006":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282016%29%201080p/The%20Belko%20Experiment%20%282016%29%201080p/The.Belko.Experiment.2016.1080p.BRRiP.6CH.ShAaNiG.mkv","1080p","1.65 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282016%29/The%20Belko%20Experiment%20%282016%29%20720p/The.Belko.Experiment.2016.720p.BRRip.800MB.MkvCage.mkv","720p","801 MB"]],"341106":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Swedish%20Language/Ingrid%20Bergman%20in%20Her%20Own%20Words%20%282015%29%20720p%20%28Sweden%29/Ingrid.Bergman.in.Her.Own.Words.2015.720p.BRRip.999MB.MkvCage.mkv","720p","1000 MB"]],"349006":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282015%29/Bin%20Roye%20%282015%29/Bin%20Roye%202015%20Hindi%20Custom%20DvDRip%20x264%20AC3%202.0%20-DDR.mkv","HD","1.64 GB"]],"355506":[[2,"/DHAKA-FLIX-7/English%20Movies/%282016%29/SiREN%20%282016%29%20720p%20WEBRip/SiREN.2016.720p.WEB-DL.650MB.MkvCage.mkv","720p","655 MB"]],"360606":[[2,"/DHAKA-FLIX-7/English%20Movies/%282016%29/Adventures%20in%20Babysitting%20%282016%29%20720p%20WEBRip/Adventures.in.Babysitting.2016.720p.WEB-DL.700MB.MkvCage.mkv","720p","702 MB"]],"366506":[[2,"/DHAKA-FLIX-7/English%20Movies/%282015%29/Agoraphobia%20%282015%29%20720p/Agoraphobia.2015.720p.BluRay.x264-%5BYTS.AG%5D.mp4","720p","627 MB"]],"367206":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Chinese%20Language/Sword%20Master%20%282016%29%201080p%20%5BDual%20Audio%5D/Sword%20Master%20%282016%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BChinese%205.1%5D%20-MsMod.mkv","1080p","1.9 GB"]],"368006":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282016%29/24%20%282016%29%201080p%20%5BDual%20Audio%5D/24%20%282016%29%20UNCUT%20DS4K%20WEBRip%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BTamil%205.1%5D%20-HDHub.mkv","1080p","2.25 GB"],[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2016/24%20%282016%29%20720p%20%28Tamil%29/24%20%282016%29%20Tamil%20Uncut%20720p%20HDRip%20x264%20AAC%20-Kamalesh-.mkv","720p","1.36 GB"]],"374606":[[2,"/DHAKA-FLIX-7/English%20Movies/%282016%29/Love%27s%20Complicated%20%282016%29%20720p%20WEBRip/Loves.Complicated.2016.720p.AMZN.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"376206":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282015%29/Pyaar%20Na%20Manne%20Haar%20%282015%29/Pyaar%20Na%20Manne%20Haar%202015%20Punjabi%20DVDRip%20AAC.mkv","HD","698 MB"]],"393306":[[2,"/DHAKA-FLIX-7/English%20Movies/%282017%29/The%20Veil%20%282017%29%20720p%20WEBRip/The.Veil.2017.720p.WEBRiP.750MB.ShAaNiG.mkv","720p","757 MB"]],"396806":[[2,"/DHAKA-FLIX-7/English%20Movies/%282018%29/Anon%20%282018%29%20720p/Anon%202018%20720p%20BluRay%20x264%20ESub%20%5BMW%5D.mkv","720p","1.09 GB"]],"400106":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282017%29%201080p/Bright%20%282017%29%201080p%20NF/Bright%20%282017%29%201080p%20NF-WEB%20x264%20ESub%20-%20mkvCinemas.mkv","1080p","1.79 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282017%29/Bright%20%282017%29%20720p%20WEBRip/Bright.2017.720p.WEBRip.950MB.MkvCage.mkv","720p","953 MB"]],"400706":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282016%29/Chhota%20Bheem-Himalayan%20Adventure%20%282016%29%20720p/Chhota%20Bheem%20Himalayan%20Adventure%202016%20Hindi%20720p%20DvDRip%20x264%20AAC%20-%20Hon3y.mkv","720p","749 MB"]],"409206":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282014%29/Ice%20Cream%20%282014%29%20720p%20%5BDual%20Audio%5D/Ice%20Cream%20%282014%29%20720p%20UNCUT%20HDRip%20x264%20%5BDual%20Audio%5D%20%5BHindi%20DD%202.0%20-%20Telugu%202.0%5D.mkv","720p","1023 MB"]],"414206":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282017%29/Shivalinga%20%282017%29%20720p%20%5BDual%20Audio%5D/Shivalinga%20%282017%29%20720p%20UNCUT%20HDRip%20x264%20Eng%20Subs%20%5BDual%20Audio%5D%20%5BHindi%20DD%202.0%20-%20Tamil%20DD%205.1%5D.mkv","720p","1.42 GB"],[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2017/Shivalinga%20%282017%29%20720p%20%28Tamil%29/Shivalinga%20%282017%29%20720p%20DVDRip%20-%20x264%20-%20AC3%205.1%20-%201.4GB%20-%20Tamil%20-%20TRockers.mkv","720p","1.45 GB"]],"414906":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282022%29%201080p/The%20Batman%20%282022%29%201080p/The%20Batman%20%282022%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%207.1%20ESub-Pahe.mkv","1080p","2.75 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282022%29/The%20Batman%20%282022%29%20720p%20%5BDual%20Audio%5D/The%20Batman%20%282022%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.83 GB"]],"415106":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282016%29/Bollywood%20Diaries%20%282016%29%201080p/Bollywood%20Diaries%20%282016%29%20Hindi%201080p%20WEBRip%20x264%20DD5.1%20ESub%20-%20mkvCinemas.mkv","1080p","3.36 GB"]],"417406":[[2,"/DHAKA-FLIX-7/English%20Movies/%282016%29/The%20Possession%20Experiment%20%282016%29%20720p/The.Possession.Experiment.2016.UNCUT.720p.BRRip.x264-MkvCage.Com.mkv","720p","803 MB"]],"419706":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282019%29%201080p/Mary%20%282019%29%201080p/Mary.2019.1080p.BluRay.x264.DD5.1.ESub-GalaxyRG.mkv","1080p","1.4 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/Mary%20%282019%29%20720p/Mary.2019.720p.BluRay.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"420506":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282016%29/Shourya%20%282016%29%20720p%20%5BDual%20Audio%5D/Shourya%20%282016%29%20UNCUT%20720p%20HDRip%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%20DD2.0%2BTelugu%205.1%5D.mkv","720p","1.34 GB"]],"424606":[[2,"/DHAKA-FLIX-7/English%20Movies/%282015%29/River%20%282015%29%20720p/River.2015.720p.BRRip.750MB.MkvCage.mkv","720p","751 MB"]],"425906":[[2,"/DHAKA-FLIX-7/English%20Movies/%282022%29/The%20Prototype%20%282022%29%20720p%20WEBRip/The.Prototype.2022.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"430306":[[2,"/DHAKA-FLIX-7/English%20Movies/%282017%29/Go%20North%20%282017%29%20720p%20WEBRip/Go.North.2017.720p.WEB-DL.900MB.ShAaNiG.mkv","720p","900 MB"]],"430406":[[2,"/DHAKA-FLIX-7/English%20Movies/%282017%29/Running%20Wild%20%282017%29%20720p%20WEBRip/Running.Wild.2017.720p.WEB-DL.900MB.ShAaNiG.mkv","720p","910 MB"]],"441906":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282017%29/Jab%20Harry%20Met%20Sejal%20%282017%29%201080p/Jab%20Harry%20Met%20Sejal%20%282017%29%20Hindi%201080p%20BluRay%20x264%20DD5.1%20ESub%20-%20mkvCinemas.mkv","1080p","4.15 GB"]],"449306":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Chinese%20Language/Battle%20of%20Memories%20%282017%29%20720p%20WEBRip%20%28China%29/Battle%20of%20Memories%20%282017%29%20Chinese%20720p%20WEB-DL%20x264%20MSubs-Mkvking.mkv","720p","708 MB"]],"449406":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282021%29/Vivo%20%282021%29%20720p%20%5BDual%20Audio%5D/Vivo%20%282021%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1022 MB"]],"465006":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282017%29/The%20Slum%20Stars%20%282017%29%20720p%20HDTV/The%20Slum%20Stars%20%282017%29%20Hindi%20720p%20HDTV%20x264%20AAC%20-%20MovCr.mkv","720p","1.28 GB"]],"467106":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282017%29/Bareilly%20Ki%20Barfi%20%282017%29%201080p/Bareilly%20Ki%20Barfi%20%282017%29%20Hindi%201080p%20BluRay%20x264%20DD5.1%20ESub%20-%20mkvCinemas.mkv","1080p","3.36 GB"]],"471506":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282018%29%201080p/Greta%20%282018%29%201080p/Greta.2018.1080p.BRRip.x264-MkvCage.ws.mkv","1080p","1.95 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282018%29/Greta%20%282018%29%20720p/Greta.2018.720p.BRRip.x264-MkvCage.ws.mkv","720p","951 MB"]],"486606":[[2,"/DHAKA-FLIX-7/English%20Movies/%282018%29/Warfighter%20%282018%29%20720p%20WEBRip/Warfighter.2018.720p.WEB-DL.x264-MkvCage.ws.mkv","720p","900 MB"]],"493006":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282018%29/Detective%20Conan-Zero%20the%20Enforcer%20%282018%29%20720p/Detective.Conan.Zero.the.Enforcer.2018.720p.BluRay.x264.900MB-Pahe.in.mkv","720p","900 MB"]],"501606":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282018%29/Ranam%20%282018%29%201080p%20%5BDual%20Audio%5D/Ranam%20%282018%29%20UNCUT%201080p%20WEBRip%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%20DD2.0%2BMalayalam%202.0%5D%20-DMV.mkv","1080p","2.68 GB"],[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2018/Ranam%20%282018%29%20720p%20%28Malayalam%29/Ranam%20%282018%29%20Malayalam%20720p%20DVDRip%20x264%20AC3%205.1%20ESub%20%5BMovCr%5D.mkv","720p","1.36 GB"]],"502406":[[2,"/DHAKA-FLIX-7/English%20Movies/%282018%29/St.%20Agatha%20%282018%29%20720p/St.Agatha.2018.720p.BRRip.x264-MkvCage.ws.mkv","720p","951 MB"]],"503706":[[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/The%20Haunting%20of%20Sharon%20Tate%20%282019%29%20720p%20WEBRip/The.Haunting.of.Sharon.Tate.2019.720p.WEB-DL.x264-MkvCage.ws.mkv","720p","751 MB"]],"505706":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/German%20Language/The%20Golden%20Glove%20%282019%29%201080p%20%28Germany%29/The%20Golden%20Glove%20%282019%29%20German%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%207.1%20ESub-Bandi.mkv","1080p","3.93 GB"]],"516806":[[2,"/DHAKA-FLIX-7/English%20Movies/%282023%29/Last%20Sentinel%20%282023%29%20720p/Last.Sentinel.2023.720p.BluRay.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"525906":[[2,"/DHAKA-FLIX-7/English%20Movies/%282018%29/Eaten%20by%20Lions%20%282018%29%20720p%20WEBRip/Eaten.By.Lions.2018.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"529106":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/Major%20Grom-Plague%20Doctor%20%282021%29%20720p%20NF%20%5BDual%20Audio%5D/Major%20Grom%20Plague%20Doctor%20%282021%29%20720p%20NF-WEB%20x264%20MSubs%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.39 GB"],[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Russian%20Language/Major%20Grom-Plague%20Doctor%20%282021%29%201080p%20NF%20%5BMulti%20Audio%5D/Major%20Grom%20Plague%20Doctor%20%282021%29%201080p%20NF-WEB%20x265%20HEVC%20MSubs%20%5BMulti%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%2BRussian%205.1%5D%20-MsMod.mkv","1080p","2.59 GB"]],"531306":[[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/Rim%20of%20the%20World%20%282019%29%20720p%20WEBRip/Rim.of.the.World.2019.720p.NF.WEB-DL.x264-MkvCage.ws.mkv","720p","853 MB"]],"532406":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282016%29/Lakeeran%20%282016%29%20720p/Lakeeran%20%282016%29%20Punjabi%20720p%20NF%20WEBRip%20x264%20AAC%205.1%20ESub%20-%20LOKiHD.mkv","720p","1 GB"]],"535006":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282005%29/Double%20Cross-Ek%20Dhoka%20%282005%29/Double%20Cross-Ek%20Dhoka%282005%29.avi","HD","1.45 GB"]],"550506":[[2,"/DHAKA-FLIX-7/English%20Movies/%282018%29/Saint%20Judy%20%282018%29%20720p/Saint.Judy.2018.720p.BluRay.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"550606":[[2,"/DHAKA-FLIX-7/Kolkata%20Bangla%20Movies/%282018%29/Tui%20Sudhu%20Amar%20%282018%29%20720p%20HDTV/Tui%20Sudhu%20Amar%20%282018%29%20Bengali%20720p%20HDTVRip%20x264%20AAC%20%5BJM%20Team%5D.mkv","720p","1.23 GB"],[2,"/DHAKA-FLIX-7/Kolkata%20Bangla%20Movies/%282018%29/Tui%20Sudhu%20Amar%20%282018%29%20720p%20HDTV/Tui%20Sudhu%20Amar%20Movie%20%282018%29%20Bengali%20480p%20HDTVRip%20%5BGaanBD24%5D.mp4","480p","1.45 GB"]],"551406":[[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/Me%20%26%20My%20Left%20Brain%20%282019%29%20720p%20WEBRip/Me.And.My.Left.Brain.2019.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"566206":[[2,"/DHAKA-FLIX-7/English%20Movies/%282018%29/Dead%20End%20%282018%29%20720p%20WEBRip/Dead.End.2018.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","798 MB"]],"567006":[[0,"/DHAKA-FLIX-14/Animation%20Movies%20%281080p%29/Kabaneri%20of%20the%20Iron%20Fortress%20Movie%203-The%20Battle%20of%20Unato%20%282019%29%201080p%20WEBRip/Kabaneri%20of%20the%20Iron%20Fortress%20Movie%203-The%20Battle%20of%20Unato%20%282019%29%20Japanese%201080p%20AMZN%20WEB-DL%20x265%20HEVC%205.1%20ESub-QxR.mkv","1080p","1 GB"]],"569106":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282019%29/Mamangam%20%282019%29%20720p%20%28Hindi%20Dubbed%29/Mamangam%20%282019%29%20Hindi%20Dubbed%20720p%20AMZN%20WEBRip%20x264%20AAC%20ESub%20-%20mkvCinemas.mkv","720p","1.29 GB"],[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2019/Mamangam%20%282019%29%20720p%20%28Malayalam%29/Mamangam%20%282019%29%20Malayalam%20720p%20HDRip%20x264%20AAC%20ESub%20-1TMV.mkv","720p","1.47 GB"],[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2019/Mamangam%20%282019%29%20720p%20%28Malayalam%29/Mamangam%20%282019%29%20Telugu%20Proper%20720p%20HDRip%20x264%20ESub%20-TR.mkv","720p","1.44 GB"]],"573106":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Indonesian%20Language/The%203rd%20Eye%202%20%282019%29%20720p%20WEBRip%20%28Indonesia%29/The.3rd.Eye.2.a.k.a.Mata.Batin.2.2019.Indonesian.720p.NF.WEB-DL.x264.AAC-Mkvking.mkv","720p","1.15 GB"]],"576706":[[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/Tito%20%282019%29%20720p%20WEBRip/Tito.2019.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"577206":[[2,"/DHAKA-FLIX-7/Kolkata%20Bangla%20Movies/%282015%29/Load%20Shedding%20%282015%29%201080p/Load%20Shedding%20%282015%29%20Bengali%201080p%20WEBRip%20x264%20AAC%20-FDM.mkv","1080p","2.45 GB"]],"578906":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Chinese%20Language/Jade%20Dynasty%20%282019%29%20720p%20%28China%29/Jade.Dynasty.2019.CHINESE.720p.BluRay.x264.ESub-Mkvking.mkv","720p","762 MB"]],"582006":[[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/Coriolanus%20%282019%29%20720p%20WEBRip/Coriolanus.2019.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","798 MB"]],"582306":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/Assassin%2033%20A.D.%20%282020%29%20720p%20WEBRip/Assassin.33.A.D.2020.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"583406":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/Judas%20and%20the%20Black%20Messiah%20%282021%29%20720p/Judas.and.the.Black.Messiah.2021.720p.BluRay.800MB.x264-GalaxyRG.mkv","720p","886 MB"]],"584206":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282019%29/Hum%20Chaar%20%282019%29%20720p/Hum%20Chaar%20%282019%29%20Hindi%20720p%20HDRip%20x264%20AAC%20ESub%20-%20Downloadhub.mkv","720p","1.05 GB"]],"586306":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2013/Progress%20Report%20%282013%29%20Malayalam%20DVDRip/Progress%20Report%20%282013%29%201CD%20Malayalam%20DVDRip%20x264%20MP4.mp4","HD","700 MB"]],"590306":[[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/Hearts%20and%20Bones%20%282019%29%20720p%20WEBRip/Hearts.And.Bones.2019.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"590706":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/Jiu%20Jitsu%20%282020%29%20720p%20WEBRip/Jiu.Jitsu.2020.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"590906":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282019%29/Kavacha%20%282019%29%20720p%20%5BDual%20Audio%5D/Kavacha%20%282019%29%20UNCUT%20720p%20WEBRip%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BKannada%202.0%5D%20-DMV.mkv","720p","1.4 GB"],[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2019/Kavacha%20%282019%29%20720p%20%28Kannada%29/Kavacha%20%282019%29%20Kannada%20720p%20WEB-HD%20AVC%20AAC%20-%20MovCr.mkv","720p","967 MB"]],"594306":[[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/Gutterbug%20%282019%29%20720p%20WEBRip/Gutterbug.2019.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"600706":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Korean%20Language/Height%20of%20the%20Wave%20%282019%29%201080p%20WEBRip/Height%20of%20the%20Wave%20%282019%29%20Korean%201080p%20WEB-DL%20x265%20HEVC%2010bit%20ESub-BONE.mp4","1080p","1009 MB"]],"603206":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/Dream%20Horse%20%282020%29%20720p%20%5BDual%20Audio%5D/Dream%20Horse%20%282020%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.18 GB"]],"604306":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282003%29/Patth%20%282003%29%20720p/Patth%202003%20WebRip%20720p%20Hindi%20AAC%202.0%20x264%20ESub%20-%20mkvCinemas.mkv","720p","1.37 GB"]],"606906":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Korean%20Language/Steel%20Rain%202%20%282020%29%20720p%20%5BDual%20Audio%5D/Steel%20Rain%202%20Summit%20%282020%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BKorean%205.1%5D%20-mkvC.mkv","720p","1.48 GB"]],"612106":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2019/Romantic%20Criminals%20%282019%29%20720p%20%28Tamil%29/Romantic%20Criminals%20%282019%29%20%5BTamil%2BTelugu%5D%20720p%20HDRip%20ESub%20-%20MovCr.mkv","720p","1.31 GB"],[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2019/Romantic%20Criminals%20%282019%29%20720p%20%28Telugu%29/Romantic%20Criminals%20%282019%29%20Telugu%20Proper%20720p%20HDRip%20x264%205.1%20ESub%20-%20MovCr.mkv","720p","1.23 GB"]],"612706":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/Work%20It%20%282020%29%20720p%20WEBRip/Work.It.2020.720p.NF.WEBRip.800MB.x264-GalaxyRG.mkv","720p","794 MB"]],"612806":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%281995%29%20%26%20Before/Heer%20Ranjha%20%281992%29%201080p/Heer%20Ranjha%20%281992%29%20Hindi%201080p%20WEBRip%20x264%20DD2.0%20ESub%20-%20mkvCinemas.mkv","1080p","4.15 GB"]],"614206":[[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/For%20We%20Are%20Many%20%282019%29%20720p%20WEBRip/For.We.Are.Many.2019.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"619106":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/Chasing%20Wonders%20%282020%29%20720p%20WEBRip/Chasing.Wonders.2020.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"621206":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Korean%20Language/Sodak%20Sodak%20%282018%29%20720p%20HDRip/Sodak.Sodak.aka.The.Whispering.2018.Korean.720p.HDRip.x264.ESub-Mkvking.mkv","720p","747 MB"]],"621306":[[2,"/DHAKA-FLIX-7/English%20Movies/%282018%29/Double%20Eagle%20Ranch%20%282018%29%20720p%20WEBRip/Double.Eagle.Ranch.2018.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"624406":[[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/All%20About%20Who%20You%20Know%20%282019%29%20720p%20WEBRip/All.About.Who.You.Know.2019.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"629006":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282019%29/Hawaa%20%282019%29%20720p%20%5BDual%20Audio%5D/Hawaa%20%282019%29%20UNCUT%20720p%20HDRip%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%20DD2.0%2BTelugu%20DD5.1%5D.mkv","720p","1.5 GB"],[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2019/Hawaa%20%282019%29%20720p%20%28Telugu%29/Hawaa%20%282019%29%20Telugu%20720p%20HDRip%20x264%20ESub%20-%20MovCr.mkv","720p","1.36 GB"]],"630106":[[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/1-2%20New%20Year%20%282019%29%20720p%20WEBRip/1.2.New.Year.2019.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"634906":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2019/Sinnga%20%282019%29%20720p%20%28Kannada%29/Sinnga%20%282019%29%20Kannada%20Proper%20720p%20HDRip%20x264%20DD5.1%20ESub%20-TR.mkv","720p","1.4 GB"]],"638806":[[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/Holiday%20Hearts%20%282019%29%20720p%20HDTV/Holiday.Hearts.2019.720p.HDTV.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"639106":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2019/Rama%20Chakkani%20Seetha%20%282019%29%20720p%20%28Telugu%29/Rama%20Chakkani%20Seetha%20%282019%29%20Telugu%20720p%20HDRip%20x264%20AAC%20ESub%20-%20MovCr.mkv","720p","1.29 GB"]],"652806":[[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/Lion%20Killer%20%282019%29%20720p%20WEBRip/Lion.Killer.2019.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"653606":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/The%20Last%20Shift%20%282020%29%20720p%20WEBRip/The.Last.Shift.2020.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"660006":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/French%20Language/Madame%20Claude%20%282021%29%20720p%20WEBRip%20%28France%29/Madame.Claude.2021.FRENCH.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","799 MB"]],"663706":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/Cupid%20%282020%29%20720p%20WEBRip/Cupid.2020.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"684006":[[2,"/DHAKA-FLIX-7/English%20Movies/%282022%29/Fisherman%27s%20Friends-One%20and%20All%20%282022%29%20720p/Fishermans.Friends.One.And.All.2022.720p.BluRay.800MB.x264-GalaxyRG.mkv","720p","798 MB"]],"684806":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282020%29/Bunker%20%282020%29%201080p/Bunker%20%282020%29%20Hindi%201080p%20WEBRip%20x264%20AAC%202.0%20ESub%20-%20mkvCinemas.mkv","1080p","2.47 GB"]],"696506":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282025%29%201080p/Mickey%2017%20%282025%29%201080p/Mickey%2017%20%282025%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%207.1%20MSubs-PSA.mkv","1080p","2.29 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282025%29/Mickey%2017%20%282025%29%20720p%20WEBRip/Mickey.17.2025.720p.iT.WEB-DL.x264.MSubs-Pahe.mkv","720p","1.19 GB"]],"696806":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282022%29%201080p/The%20Adam%20Project%20%282022%29%201080p%20NF/The%20Adam%20Project%20%282022%29%201080p%20NF-WEB%20x265%20HEVC%2010bit%20AAC%205.1%20MSubs-PSA.mkv","1080p","1.6 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282022%29/The%20Adam%20Project%20%282022%29%20720p%20NF%20%5BDual%20Audio%5D/The%20Adam%20Project%20%282022%29%20720p%20NF-WEB%20x264%20MSubs%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.11 GB"]],"712906":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282015%29/Gurudakshina%20%282015%29%201080p/Gurudakshina%20%282015%29%20Hindi%201080p%20WEBRip%20x264%20AAC%202.0%20-%20mkvCinemas.mkv","1080p","3.14 GB"]],"716706":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/The%20Swing%20of%20Things%20%282020%29%20720p/The.Swing.of.Things.2020.720p.BluRay.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"718206":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2020/Prawaas%20%282020%29%20720p%20%28Marathi%29/Prawaas.2020.Marathi.720p.AMZN.WEBRip.x264.6CH.ESub-BonsaiHD.mkv","720p","981 MB"]],"719106":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/The%20Curse%20of%20Hobbes%20House%20%282020%29%20720p%20WEBRip/The.Curse.of.Hobbes.House.2020.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"725206":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/DieRy%20%282020%29%20720p%20WEBRip/DieRy.2020.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"727306":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/Safety%20%282020%29%20720p%20WEBRip/Safety.2020.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","798 MB"]],"733006":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/Attack%20of%20the%20Unknown%20%282020%29%20720p/Attack.of.the.Unknown.2020.720p.BluRay.800MB.x264-GalaxyRG.mkv","720p","820 MB"]],"733906":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/John%20Bronco%20%282020%29%20720p%20WEBRip/John.Bronco.2020.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","792 MB"]],"736506":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/Claw%20%282021%29%20720p%20WEBRip/Claw.2021.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"738106":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/Ringolevio%20%282020%29%20720p%20WEBRip/Ringolevio.2020.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"739306":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/Anti%20Corona%20Virus%20%282020%29%20720p%20WEBRip/Anti.Corona.Virus.2020.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"758506":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/Last%20of%20the%20Grads%20%282021%29%20720p%20WEBRip/Last.of.the.Grads.2021.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"762006":[[2,"/DHAKA-FLIX-7/English%20Movies/%282022%29/The%20Lost%20Girls%20%282022%29%20720p%20WEBRip/The.Lost.Girls.2022.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"766406":[[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/15%20Killings%20%282020%29%20720p%20%5BDual%20Audio%5D/15%20Killings%20%282020%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-KmHD.mkv","720p","1.23 GB"]],"770906":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282023%29/Salaar%20%282023%29%201080p%20%5BDual%20Audio%5D/Salaar%20Part%201%20Ceasefire%20%282023%29%20UNCUT%20DS4K%201080p%20DSNP%20WEBRip%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BTelugu%205.1%5D%20-DMV.mkv","1080p","2.34 GB"]],"774806":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282022%29/Toolsidas%20Junior%20%282022%29%201080p/Toolsidas%20Junior%20%282022%29%20Hindi%201080p%20NF%20WEBRip%20x264%20DD5.1%20MSubs%20-%20mkvCinemas.mkv","1080p","2.86 GB"]],"776506":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/The%20Blazing%20World%20%282021%29%20720p%20WEBRip/The.Blazing.World.2021.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"778106":[[2,"/DHAKA-FLIX-7/English%20Movies/%282022%29/Along%20for%20the%20Ride%20%282022%29%20720p%20NF%20%5BDual%20Audio%5D/Along%20for%20the%20Ride%20%282022%29%20720p%20NF-WEB%20x264%20MSubs%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.12 GB"]],"779006":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/Cooking%20Up%20Love%20%282021%29%20720p%20WEBRip/Cooking.Up.Love.2021.720p.AMZN.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"788106":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282021%29/Pogaru%20%282021%29%201080p%20%5BMulti%20Audio%5D/Pogaru%20%282020%29%20UNCUT%201080p%20WEBRip%20x264%20ESub%20%5BMulti%20Audio%5D%5BHindi%20DD2.0%2BKannada%202.0%2BTamil%202.0%5D%20-DMV.mkv","1080p","3.06 GB"],[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2021/Pogaru%20%282021%29%20720p%20%28Tamil%29/Pogaru%20aka%20Sema%20Thimiru%20%282021%29%20Tamil%20720p%20WEBRip%20x264%20AAC%202.1%20ESub%20-MAZE.mkv","720p","2 GB"]],"794006":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/Loaded%20Monday%20%282021%29%20720p%20WEBRip/Loaded.Monday.2021.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"795206":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/Shadowland%20%282021%29%20720p%20WEBRip/Shadowland.2021.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"796606":[[2,"/DHAKA-FLIX-7/Kolkata%20Bangla%20Movies/%282022%29/Kolkatar%20Harry%20%282022%29%20720p/Kolkatar%20Harry%20%282022%29%20Bengali%20720p%20Zee5%20WEBRip%20x264%20AAC%20-TMb.mkv","720p","883 MB"]],"803906":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/Road%20to%20Damascus%20%282021%29%20720p%20WEBRip/Road.to.Damascus.2021.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"804406":[[2,"/DHAKA-FLIX-7/English%20Movies/%282024%29/The%20Piano%20Lesson%20%282024%29%20720p%20NF%20%5BDual%20Audio%5D/The%20Piano%20Lesson%20%282024%29%20720p%20NF-WEB%20x264%20MSubs%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.32 GB"]],"807606":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282023%29/Pizza%203-The%20Mummy%20%282023%29%20720p%20%5BDual%20Audio%5D/Pizza%203%20The%20Mummy%20%282023%29%20UNCUT%20720p%20AMZN%20WEBRip%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BTamil%202.0%5D%20-DLHub.mkv","720p","1.37 GB"]],"824806":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/Hoodman%20%282021%29%20720p%20WEBRip/Hoodman.2021.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"828306":[[2,"/DHAKA-FLIX-7/English%20Movies/%282022%29/Entropy%20%282022%29%20720p%20WEBRip/Entropy.2022.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"843906":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282021%29/Scooby-Doo%21%20Meets%20Courage%20the%20Cowardly%20Dog%20%282021%29%20720p%20WEBRip/Straight.Outta.Nowhere.Scooby.Doo.Meets.Courage.the.Cowardly.Dog.2021.720p.AMZN.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"],[0,"/DHAKA-FLIX-14/Animation%20Movies/%282021%29/Straight%20Outta%20Nowhere%20-%20Scooby-Doo%21%20Meets%20Courage%20the%20Cowardly%20Dog%20%282021%29%20720p%20WEBRip/Scooby-Doo.Meets.Courage.the.Cowardly.Dog.2021.720p.WEBRip.x264.ESub-MsVerse.mkv","720p","551 MB"]],"849506":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/A%20Criminal%20Affair%20-%20Lethal%20Love%20Triangle%20%282021%29%20720p%20WEBRip/Lethal.Love.Triangle.2021.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/Lethal%20Love%20Triangle%20%282021%29%20720p%20WEBRip/Lethal.Love.Triangle.2021.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"870706":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2021/Dear%20Megha%20%282021%29%20720p%20HDTV%20%28Telugu%29/Dear%20Megha%20%282021%29%20Telugu%C2%A0720p%20HDTV%20x265%20HEVC%2010bit%20AAC%20-7MR.mkv","720p","683 MB"]],"872906":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282023%29/Jawan%20%282023%29%201080p/Jawan%20%282023%29%20EXTENDED%20Hindi%201080p%20BluRay%20x264%20DD5.1%20ESub%20-%20mkvCinemas.mkv","1080p","3.25 GB"]],"882506":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/Good%20Boys%20for%20Life%20%282021%29%20720p%20WEBRip/Good.Boys.for.Life.2021.720p.AMZN.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"886806":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/The%20Wedding%20Trip%20%282021%29%20720p%20WEBRip/The.Wedding.Trip.2021.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"888506":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/A%20Godwink%20Christmas-Miracle%20of%20Love%20%282021%29%20720p%20HDRip/A.Godwink.Christmas.Miracle.of.Love.2021.720p.HDRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"889106":[[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/The%20Falconer%20%282021%29%20720p%20WEBRip/The.Falconer.2021.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"905606":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282022%29/Sammathame%20%282022%29%20720p%20%5BDual%20Audio%5D/Sammathame%20%282022%29%20UNCUT%20720p%20WEBRip%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BTelugu%205.1%5D%20-mkvC.mkv","720p","1.32 GB"]],"921106":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2022/Aa%20Ammayi%20Gurinchi%20Meeku%20Cheppali%20%282022%29%20720p%20%28Telugu%29/Aa%20Ammayi%20Gurinchi%20Meeku%20Cheppali%20%282022%29%20Telugu%20720p%20WEBRip%20x264%20DD5.1%20ESub%20-5MRulz.mkv","720p","1.07 GB"]],"935906":[[2,"/DHAKA-FLIX-7/English%20Movies/%282023%29/Scrapper%20%282023%29%20720p%20WEBRip/Scrapper.2023.720p.AMZN.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"946706":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Spanish%20Language/Lost%20%26%20Found%20%282022%29%20720p%20%5BDual%20Audio%5D/Lost%20%26%20Found%20%282022%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BSpanish%202.0%5D%20-VegaM.mkv","720p","971 MB"]],"958006":[[2,"/DHAKA-FLIX-7/English%20Movies/%282023%29/The%20Kill%20Room%20%282023%29%20720p%20WEBRip/The.Kill.Room.2023.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"965606":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282023%29/Bholaa%20%282023%29%201080p/Bholaa%20%282023%29%20Hindi%201080p%20AMZN%20WEBRip%20x264%20DD5.1%20ESub%20-%20DownloadHub.mkv","1080p","2.39 GB"]],"971606":[[2,"/DHAKA-FLIX-7/English%20Movies/%282024%29/Out%20of%20My%20Mind%20%282024%29%20720p%20WEBRip/Out.of.My.Mind.2024.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","801 MB"]],"976906":[[2,"/DHAKA-FLIX-7/English%20Movies/%282022%29/Spitfire%20Over%20Berlin%20%282022%29%20720p%20WEBRip/Spitfire.Over.Berlin.2022.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","796 MB"]],"1020006":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282023%29%201080p/Priscilla%20%282023%29%201080p%20AMZN/Priscilla%20%282023%29%201080p%20AMZN-WEB%20x265%20HEVC%2010bit%20AAC%205.1%20MSubs-PSA.mkv","1080p","1.86 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282023%29/Priscilla%20%282023%29%20720p%20WEBRip/Priscilla.2023.720p.AMZN.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]],"1032706":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282024%29/Kuch%20Khattaa%20Ho%20Jaay%20%282024%29%201080p%20HDTS/Kuch%20Khattaa%20Ho%20Jaay%20%282024%29%20Hindi%201080p%20HDTS%20x264%20AAC%20-%20CineVood.mkv","1080p","2.04 GB"]],"1035806":[[2,"/DHAKA-FLIX-7/English%20Movies/%282023%29/Detective%20Knight-Independence%20%282023%29%20720p%20%5BDual%20Audio%5D/Detective%20Knight%20Independence%20%282023%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-mkvC.mkv","720p","973 MB"]],"1057006":[[2,"/DHAKA-FLIX-7/English%20Movies/%282023%29/Sight%20%282023%29%20720p%20WEBRip/Sight.2023.720p.WEBRip.x264.ESub-MsMod.mkv","720p","818 MB"]],"1067406":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Japanese%20Language/Revolver%20Lily%20%282023%29%20720p%20WEBRip%20%28Japan%29/Revolver.Lily.2023.Japanese.720p.WEB-DL.x264.ESub-MsMod.mkv","720p","1.1 GB"]],"1092506":[[2,"/DHAKA-FLIX-7/English%20Movies/%282024%29/On%20Swift%20Horses%20%282024%29%20720p%20WEBRip/On.Swift.Horses.2024.720p.WEB-DL.x264.MSubs-MsMod.mkv","720p","964 MB"]],"1095006":[[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/Hindi%20Dubbed/%282021%29/Plan%20B%20%282021%29%20720p%20%5BDual%20Audio%5D/Plan%20B%20%282021%29%20UNCUT%20720p%20WEBRip%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BTelugu%202.0%5D%20-DMV.mkv","720p","1 GB"],[0,"/DHAKA-FLIX-14/SOUTH%20INDIAN%20MOVIES/South%20Movies/2021/Plan%20B%20%282021%29%20720p%20%28Telugu%29/Plan%20B%20%282021%29%20Telugu%20720p%20HDRip%20x264%20AAC%202.0%20ESub%20-5MRulz.mkv","720p","1.32 GB"]],"1098006":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282025%29%201080p/Fountain%20of%20Youth%20%282025%29%201080p%20ATVP/Fountain%20of%20Youth%20%282025%29%201080p%20ATVP-WEB%20x265%20HEVC%2010bit%20AAC%205.1%20MSubs-PSA.mkv","1080p","1.99 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282025%29/Fountain%20of%20Youth%20%282025%29%20720p%20WEBRip/Fountain.of.Youth.2025.720p.ATVP.WEB-DL.x264.MSubs-MsMod.mkv","720p","1.07 GB"]],"1128606":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282024%29/Snoopy%20Presents-Welcome%20Home%2C%20Franklin%20%282024%29%20720p%20ATVP%20%5BDual%20Audio%5D/Snoopy%20Presents%20Welcome%20Home%20Franklin%20%282024%29%20720p%20ATVP-WEB%20x264%20MSubs%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","417 MB"]],"1152306":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Chinese%20Language/The%20Comeback%20%282024%29%20720p%20AMZN%20%5BDual%20Audio%5D/The%20Comeback%20%282024%29%20720p%20AMZN-WEB%20x264%20%5BDual%20Audio%5D%5BHindi%202.0%2BChinese%202.0%5D%20-KmHD.mkv","720p","1.09 GB"]],"1159206":[[2,"/DHAKA-FLIX-7/English%20Movies/%282025%29/Father%20Mother%20Sister%20Brother%20%282025%29%20720p%20WEBRip/Father.Mother.Sister.Brother.2025.720p.WEB-DL.x264.ESub-MsMod.mkv","720p","892 MB"]],"1161406":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282023%29/Mastaney%20%282023%29%201080p/Mastaney%20%282023%29%20Punjabi%201080p%20AMZN%20WEBRip%20x264%20DD5.1%20ESub%20-%20mkvCinemas.mkv","1080p","4.14 GB"]],"1185806":[[0,"/DHAKA-FLIX-14/Animation%20Movies/%282026%29/PAW%20Patrol-The%20Dino%20Movie%20%282026%29%20720p%20AMZN%20%5BDual%20Audio%5D/PAW%20Patrol%20The%20Dino%20Movie%20%282026%29%20720p%20AMZN-WEB%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-HDHub.mkv","720p","1.02 GB"],[0,"/DHAKA-FLIX-14/Animation%20Movies%20%281080p%29/PAW%20Patrol-The%20Dino%20Movie%20%282026%29%201080p%20AMZN%20%5BDual%20Audio%5D/PAW%20Patrol%20The%20Dino%20Movie%20%282026%29%201080p%20AMZN-WEB%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-HDHub.mkv","1080p","1.64 GB"]],"1195506":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282025%29%201080p/Novocaine%20%282025%29%201080p%20%5BDual%20Audio%5D/Novocaine%20%282025%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","1.9 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282025%29/Novocaine%20%282025%29%20720p%20%5BDual%20Audio%5D/Novocaine%20%282025%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.14 GB"]],"1197306":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282025%29%201080p/A%20Working%20Man%20%282025%29%201080p%20AMZN%20%5BDual%20Audio%5D/A%20Working%20Man%20%282025%29%201080p%20AMZN-WEB%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-MsMod.mkv","1080p","1.56 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282025%29/A%20Working%20Man%20%282025%29%20720p%20AMZN%20%5BDual%20Audio%5D/A%20Working%20Man%20%282025%29%20720p%20AMZN-WEB%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.21 GB"]],"1202306":[[2,"/DHAKA-FLIX-7/English%20Movies/%282025%29/Hell%20House%20LLC-Lineage%20%282025%29%20720p%20WEBRip/Hell.House.Llc.Lineage.2025.720p.WEB-DL.x264.ESub-MsMod.mkv","720p","874 MB"]],"1213906":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282024%29/The%20Sabarmati%20Report%20%282024%29%201080p/The%20Sabarmati%20Report%20%282024%29%20Hindi%201080p%20HDRip%20x264%20AAC%20-%20HDHub4u.mkv","1080p","2.5 GB"],[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282024%29/The%20Sabarmati%20Report%20%282024%29%201080p/The%20Sabarmati%20Report%20%282024%29%20Hindi%201080p%20Zee5%20WEBRip%20x264%20DD5.1%20ESub%20-%20mkvCinemas.mkv","1080p","2.37 GB"]],"1222306":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282024%29/Saali%20Mohabbat%20%282024%29%201080p/Saali%20Mohabbat%20%282024%29%20Hindi%201080p%20Zee5%20DS4K%20WEBRip%20x265%20HEVC%2010bit%20DD5.1%20ESub%20-%20HDHub4u.mkv","1080p","2.11 GB"]],"1243006":[[2,"/DHAKA-FLIX-7/English%20Movies/%282025%29/H%20Is%20for%20Hawk%20%282025%29%20720p%20WEBRip/H.Is.for.Hawk.2025.720p.WEB-DL.x264.ESub-MsMod.mkv","720p","960 MB"]],"1274706":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Spanish%20Language/The%20Marked%20Woman%20%282026%29%20720p%20NF%20%5BMulti%20Audio%5D/The%20Marked%20Woman%20%282026%29%20720p%20NF-WEB%20x265%20HEVC%20MSubs%20%5BMulti%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%2BSpanish%205.1%5D%20-MsMod.mkv","720p","703 MB"]],"1290206":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Thai%20Language/The%20Paradise%20of%20Thorns%20%282024%29%201080p%20NF%20%28Thailand%29/The%20Paradise%20of%20Thorns%20%282024%29%20Thai%201080p%20NF-WEB%20x265%20HEVC%2010bit%20AAC%205.1%20MSubs-Pahe.mkv","1080p","1.34 GB"]],"1339206":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282025%29%201080p/The%20Surrender%20%282025%29%201080p%20AMZN/The%20Surrender%20%282025%29%201080p%20AMZN-WEB%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-RMT.mkv","1080p","1.03 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282025%29/The%20Surrender%20%282025%29%20720p%20WEBRip/The.Surrender.2025.720p.WEB-DL.x264.ESub-MsMod.mkv","720p","770 MB"]],"1340206":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282025%29%201080p/Tuner%20%282025%29%201080p%20AMZN/Tuner%20%282025%29%201080p%20AMZN-WEB%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-PSA.mkv","1080p","1.28 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282025%29/Tuner%20%282025%29%20720p%20WEBRip/Tuner.2025.720p.WEB-DL.x264.ESub-MsMod.mkv","720p","869 MB"]],"1382406":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Chinese%20Language/Striking%20Rescue%20%282024%29%20720p%20%5BDual%20Audio%5D/Striking%20Rescue%20%282024%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BChinese%202.0%5D%20-MsMod.mkv","720p","1.05 GB"]],"1419406":[[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Chinese%20Language/The%20Shadow%27s%20Edge%20%282025%29%201080p%20%28China%29/The%20Shadows%20Edge%20%282025%29%20Chinese%201080p%20BluRay%20x265%20HEVC%2010bit%20AC3%205.1%20MSubs-Pahe.mkv","1080p","3.15 GB"]],"1432306":[[2,"/DHAKA-FLIX-7/English%20Movies/%282026%29/Sleepwalker%20%282026%29%20720p%20WEBRip/Sleepwalker.2026.720p.WEB-DL.x264.ESub-MsMod.mkv","720p","721 MB"]],"1435606":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282026%29/Assi%20%282026%29%201080p/Assi%20%282026%29%20Hindi%201080p%20Zee5%20WEBRip%20x265%20HEVC%2010bit%20DD5.1%20ESub%20-%20HDHub4u.mkv","1080p","1.7 GB"]],"1467506":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282025%29/Costao%20%282025%29%20720p/Costao%20%282025%29%20Hindi%20720p%20Zee5%20WEBRip%20x264%20AAC%205.1%20ESub%20-%20mkvCinemas.mkv","720p","1.13 GB"]],"1492306":[[0,"/DHAKA-FLIX-14/Hindi%20Movies/%282014%29/Creature%20%282014%29%20720p/Creature%203D%20%282014%29%20upscaled%20720p%20DVDRip%20x.264%20AC3%205.1%20E.Sub%20TeamTNT.mkv","720p","2.2 GB"]]}', "m/07.json": true, "m/08.json": true, "m/09.json": true, "m/10.json": true, "m/11.json": true, "m/12.json": true, "m/13.json": true, "m/14.json": true, "m/15.json": true, "m/16.json": true, "m/17.json": true, "m/18.json": true, "m/19.json": true, "m/20.json": true, "m/21.json": true, "m/22.json": true, "m/23.json": true, "m/24.json": true, "m/25.json": true, "m/26.json": true, "m/27.json": true, "m/28.json": true, "m/29.json": true, "m/30.json": true, "m/31.json": true, "m/32.json": true, "m/33.json": true, "m/34.json": true, "m/35.json": true, "m/36.json": true, "m/37.json": true, "m/38.json": true, "m/39.json": true, "m/40.json": true, "m/41.json": true, "m/42.json": true, "m/43.json": true, "m/44.json": true, "m/45.json": true, "m/46.json": true, "m/47.json": true, "m/48.json": true, "m/49.json": true, "m/50.json": true, "m/51.json": true, "m/52.json": true, "m/53.json": true, "m/54.json": true, "m/55.json": true, "m/56.json": true, "m/57.json": true, "m/58.json": true, "m/59.json": true, "m/60.json": true, "m/61.json": true, "m/62.json": true, "m/63.json": true, "m/64.json": true, "m/65.json": true, "m/66.json": true, "m/67.json": true, "m/68.json": true, "m/69.json": true, "m/70.json": true, "m/71.json": true, "m/72.json": true, "m/73.json": true, "m/74.json": true, "m/75.json": true, "m/76.json": true, "m/77.json": true, "m/78.json": true, "m/79.json": true, "m/80.json": true, "m/81.json": true, "m/82.json": true, "m/83.json": true, "m/84.json": true, "m/85.json": true, "m/86.json": true, "m/87.json": true, "m/88.json": true, "m/89.json": true, "m/90.json": true, "m/91.json": true, "m/92.json": true, "m/93.json": true, "m/94.json": true, "m/95.json": true, "m/96.json": true, "m/97.json": true, "m/98.json": true, "m/99.json": true, "t/00.json": true, "t/01.json": true, "t/02.json": true, "t/03.json": true, "t/04.json": true, "t/05.json": true, "t/06.json": true, "t/07.json": true, "t/08.json": true, "t/09.json": true, "t/10.json": true, "t/11.json": true, "t/12.json": true, "t/13.json": true, "t/14.json": true, "t/15.json": true, "t/16.json": true, "t/17.json": true, "t/18.json": true, "t/19.json": true, "t/20.json": true, "t/21.json": true, "t/22.json": true, "t/23.json": true, "t/24.json": true, "t/25.json": true, "t/26.json": true, "t/27.json": true, "t/28.json": true, "t/29.json": true, "t/30.json": true, "t/31.json": true, "t/32.json": true, "t/33.json": true, "t/34.json": true, "t/35.json": true, "t/36.json": true, "t/37.json": true, "t/38.json": true, "t/39.json": true, "t/40.json": true, "t/41.json": true, "t/42.json": true, "t/43.json": true, "t/44.json": true, "t/45.json": true, "t/46.json": true, "t/47.json": true, "t/48.json": true, "t/49.json": true, "t/50.json": true, "t/51.json": true, "t/52.json": true, "t/53.json": true, "t/54.json": true, "t/55.json": true, "t/56.json": true, "t/57.json": true, "t/58.json": true, "t/59.json": true, "t/60.json": true, "t/61.json": true, "t/62.json": true, "t/63.json": true, "t/64.json": true, "t/65.json": true, "t/66.json": true, "t/67.json": true, "t/68.json": true, "t/69.json": true, "t/70.json": true, "t/71.json": true, "t/72.json": true, "t/73.json": true, "t/74.json": true, "t/75.json": true, "t/76.json": true, "t/77.json": true, "t/78.json": true, "t/79.json": true, "t/80.json": true, "t/81.json": true, "t/82.json": true, "t/83.json": true, "t/84.json": true, "t/85.json": true, "t/86.json": true, "t/87.json": true, "t/88.json": true, "t/89.json": true, "t/90.json": true, "t/91.json": true, "t/92.json": true, "t/93.json": true, "t/94.json": true, "t/95.json": true, "t/96.json": true, "t/97.json": true, "t/98.json": true, "t/99.json": true }, local: { m: '{"634649":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282021%29%201080p/Spider-Man%20-%20No%20Way%20Home%20%282021%29%201080p/Spider-Man%20No%20Way%20Home%20%282021%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-mkvC.mkv","1080p","2.74 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282021%29%201080p/Spider-Man%20-%20No%20Way%20Home%20%282021%29%201080p/Spider-Man%20No%20Way%20Home%20%282021%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-PSA.mkv","1080p","2.17 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/Marvel%20Cinematic%20Universe-MCU%20Collection%201080p%20%5BDual%20Audio%5D/27%20-%20Spider-Man%20-%20No%20Way%20Home%20%282021%29%201080p%20%5BDual%20Audio%5D/Spider-Man%20No%20Way%20Home%20%282021%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","3.04 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/Marvel%20Cinematic%20Universe-MCU%20Collection%201080p%20%5BDual%20Audio%5D/27%20-%20Spider-Man%20-%20No%20Way%20Home%20%282021%29%201080p%20%5BDual%20Audio%5D/Spider-Man%20No%20Way%20Home%20%282021%29%20EXTENDED%201080p%20AMZN-WEB%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","3.6 GB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/172.%20Spider-Man%20-%20No%20Way%20Home%20%282021%29%201080p%20%5BDual%20Audio%5D/Spider-Man%20No%20Way%20Home%20%282021%29%20EXTENDED%201080p%20AMZN-WEB%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","3.6 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/Spider-Man%20-%20No%20Way%20Home%20%282021%29%20720p%20%5BDual%20Audio%5D/Spider-Man%20No%20Way%20Home%20%282021%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.54 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282021%29/Spider-Man%20-%20No%20Way%20Home%20%282021%29%20720p%20%5BDual%20Audio%5D/Spider-Man%20No%20Way%20Home%20%282021%29%20EXTENDED%20720p%20AMZN-WEB%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.63 GB"]],"299534":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282019%29%201080p/Avengers-Endgame%20%282019%29%201080p/Avengers-Endgame%20%282019%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%207.1%20MSubs-Tigole.mkv","1080p","5.71 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282026%29%201080p/Avengers-Endgame%20-%20Encore%20%282026%29%201080p%20DSNP%20%5BDual%20Audio%5D/Avengers%20Endgame%20Encore%20%282026%29%20iMAX%201080p%20DSNP-WEB%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-HDHub.mkv","1080p","3.13 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/Marvel%20Cinematic%20Universe-MCU%20Collection%201080p%20%5BDual%20Audio%5D/22%20-%20Avengers-Endgame%20%282019%29%201080p%20%5BDual%20Audio%5D/Avengers-Endgame%20%282019%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","4.8 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/Marvel%20Cinematic%20Universe-MCU%20Collection%201080p%20%5BDual%20Audio%5D/22%20-%20Avengers-Endgame%20%282019%29%201080p%20%5BDual%20Audio%5D/Avengers-Endgame%20%282019%29%20RM4K%201080p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-Ranvijay.mkv","1080p","7.34 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/Marvel%20Cinematic%20Universe-MCU%20Collection%201080p%20%5BDual%20Audio%5D/39%20-%20Avengers-Endgame%20-%20Encore%20%282026%29%201080p%20DSNP%20%5BDual%20Audio%5D/Avengers%20Endgame%20Encore%20%282026%29%20iMAX%201080p%20DSNP-WEB%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-HDHub.mkv","1080p","3.13 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/Avengers-Endgame%20%282019%29%20720p%20%5BDual%20Audio%5D/Avengers-Endgame%20%282019%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.82 GB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/080.%20Avengers-Endgame%20%282019%29%201080p%20%5BDual%20Audio%5D/Avengers-Endgame%20%282019%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","4.8 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282026%29/Avengers-Endgame%20-%20Encore%20%282026%29%20720p%20DSNP%20%5BDual%20Audio%5D/Avengers%20Endgame%20Encore%20%282026%29%20iMAX%20720p%20DSNP-WEB%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-HDHub.mkv","720p","1.76 GB"]],"940721":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282023%29%201080p/Godzilla%20Minus%20One%20%282023%29%201080p%20%5BDual%20Audio%5D/Godzilla%20Minus%20One%20%282023%29%201080p%20BluRay%20x265%20HEVC%20MSubs%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","2.21 GB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/177.%20Godzilla%20Minus%20One%20%282023%29%201080p%20%5BMulti%20Audio%5D/Godzilla%20Minus%20One%20%282023%29%201080p%20BluRay%20x265%20HEVC%20MSubs%20%5BMulti%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%2BJapanese%205.1%5D%20-MsMod.mkv","1080p","2.38 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282023%29/Godzilla%20Minus%20One%20%282023%29%20720p%20%5BDual%20Audio%5D/Godzilla%20Minus%20One%20%282023%29%20720p%20BluRay%20x264%20MSubs%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.3 GB"],[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Japanese%20Language/Godzilla%20Minus%20One%20%282023%29%201080p%20%5BMulti%20Audio%5D/Godzilla%20Minus%20One%20%282023%29%201080p%20BluRay%20x265%20HEVC%20MSubs%20%5BMulti%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%2BJapanese%205.1%5D%20-MsMod.mkv","1080p","2.38 GB"]],"872585":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282023%29%201080p/Oppenheimer%20%282023%29%201080p%20%5BDual%20Audio%5D/Oppenheimer%20%282023%29%20IMAX%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","4.17 GB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/089.%20Oppenheimer%20%282023%29%201080p%20%5BDual%20Audio%5D/Oppenheimer%20%282023%29%20IMAX%201080p%20BluRay%20x265%20HEVC%20MSubs%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-OlaM.mkv","1080p","9.51 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282023%29/Oppenheimer%20%282023%29%20720p%20%5BDual%20Audio%5D/Oppenheimer%20%282023%29%20IMAX%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.91 GB"]],"361743":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282022%29%201080p/Top%20Gun-Maverick%20%282022%29%201080p%20%5BDual%20Audio%5D/Top%20Gun%20Maverick%20%282022%29%20IMAX%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","3.03 GB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/138.%20Top%20Gun-Maverick%20%282022%29%201080p%20%5BDual%20Audio%5D/Top%20Gun%20Maverick%20%282022%29%20IMAX%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","3.03 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282022%29/Top%20Gun-Maverick%20%282022%29%20720p%20%5BDual%20Audio%5D/Top%20Gun%20Maverick%20%282022%29%20IMAX%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.35 GB"]],"299536":[[2,"/DHAKA-FLIX-7/3D%20Movies/Avengers-Infinity%20War%20%282018%29%201080p%20%5B3D%5D/Avengers.Infinity.War.2018.3D.HSBS.1080p.BluRay.x264-%5BYTS.AM%5D.mp4","1080p","2.39 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282018%29%201080p/Avengers-Infinity%20War%20%282018%29%201080p/Avengers-Infinity%20War%20%282018%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%207.1%20MSubs-Prof.mkv","1080p","6.06 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282018%29%201080p/Avengers-Infinity%20War%20%282018%29%201080p/Avengers-Infinity%20War%20%282018%29%202160p%20BluRay%20x265%20HEVC%2010bit%20HDR%20AAC%207.1%20MSubs-Tigole.mkv","4K","12.1 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/Marvel%20Cinematic%20Universe-MCU%20Collection%201080p%20%5BDual%20Audio%5D/19%20-%20Avengers-Infinity%20War%20%282018%29%201080p%20%5BDual%20Audio%5D/Avengers-Infinity%20War%20%282018%29%201080p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","4.82 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282018%29/Avengers-Infinity%20War%20%282018%29%20720p%20%5BDual%20Audio%5D/Avengers%20Infinity%20War%20%282018%29%20720p%20BluRay%20x264%20MSubs%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-LOKiHD.mkv","720p","1.58 GB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/064.%20Avengers-Infinity%20War%20%282018%29%201080p%20%5BDual%20Audio%5D/Avengers-Infinity%20War%20%282018%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%207.1%5D%20-OlaM.mkv","1080p","3.37 GB"]],"359724":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282019%29%201080p/Ford%20v%20Ferrari%20%282019%29%201080p/Ford%20V%20Ferrari%20%282019%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%207.1%20ESub-Vyndros.mkv","1080p","5.52 GB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/210.%20Ford%20v%20Ferrari%20%282019%29%201080p%20%5BDual%20Audio%5D/Ford%20v%20Ferrari%20%282019%29%201080p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","4.68 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/Ford%20v%20Ferrari%20%282019%29%20720p%20%5BDual%20Audio%5D/Ford%20v%20Ferrari%20%282019%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-%20mkvC.mkv","720p","1.53 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/Ford%20v%20Ferrari%20%282019%29%20720p%20%5BDual%20Audio%5D/Ford.v.Ferrari.2019.720p.BluRay.900MB.x264-GalaxyRG.mkv","720p","897 MB"]],"600354":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282020%29%201080p/The%20Father%20%282020%29%201080p/The%20Father%20%282020%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-PSA.mkv","1080p","1.18 GB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/135.%20The%20Father%20%282020%29%201080p/The%20Father%20%282020%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-Tigole.mkv","1080p","3.25 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282020%29/The%20Father%20%282020%29%20720p/The.Father.2020.720p.BluRay.800MB.x264-GalaxyRG.mkv","720p","865 MB"]],"324857":[[2,"/DHAKA-FLIX-7/3D%20Movies/Spider-Man%20-%20Into%20the%20Spider-Verse%20%282018%29%201080p%20%5B3D%5D/Spider-Man.Into.the.Spider.Verse.2018.3D.Half-SBS.1080p.BluRay.x265.HEVC.10bit.AAC.6CH-PSA.mkv","1080p","2.61 GB"],[0,"/DHAKA-FLIX-14/Animation%20Movies/%282018%29/Spider-Man%20-%20Into%20the%20Spider-Verse%20%282018%29%20720p%20%5BDual%20Audio%5D/Spider-Man%20Into%20the%20Spider-Verse%20%282018%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.17 GB"],[0,"/DHAKA-FLIX-14/Animation%20Movies%20%281080p%29/Spider-Man%20-%20Into%20the%20Spider-Verse%20%282018%29%201080p%20%5BDual%20Audio%5D/Spider-Man%20Into%20the%20Spider-Verse%20%282018%29%201080p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-ExtraM.mkv","1080p","2.6 GB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/065.%20Spider-Man%20-%20Into%20the%20Spider-Verse%20%282018%29%201080p%20%5BDual%20Audio%5D/Spider-Man%20Into%20the%20Spider-Verse%20%282018%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","2.59 GB"]],"475557":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282019%29%201080p/Joker%20%282019%29%201080p%20%5BDual%20Audio%5D/Joker%20%282019%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","2 GB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/081.%20Joker%20%282019%29%201080p%20%5BDual%20Audio%5D/Joker%20%282019%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-OlaM.mkv","1080p","4.07 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282019%29/Joker%20%282019%29%20720p%20%5BDual%20Audio%5D/Joker%20%282019%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.17 GB"]],"496243":[[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/034.%20Parasite%20%282019%29%201080p%20%5BDual%20Audio%5D/Parasite%20%282019%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BKorean%207.1%5D%20-OlaM.mkv","1080p","2.21 GB"],[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Korean%20Language/Parasite%20%282019%29%201080p%20%5BDual%20Audio%5D/Parasite%20%282019%29%201080p%20BluRay%20x265%20HEVC%20MSubs%20%5BDual%20Audio%5D%5BHindi%20DD5.1%2BKorean%20DD5.1%5D%20-imSamir.mkv","1080p","3.18 GB"],[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Korean%20Language/Parasite%20%282019%29%201080p%20%5BDual%20Audio%5D/Parasite%20%282019%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%20DD5.1%2BKorean%20DD5.1%5D%20-%20mkvC.mkv","720p","1.32 GB"]],"354912":[[2,"/DHAKA-FLIX-7/3D%20Movies/Coco%20%282017%29%201080p%20%5B3D%5D/Coco%202017%201080p%203D%20BluRay%20Half-SBS%20x264%20DTS%205.1%20-%20Hon3y.mkv","1080p","4.35 GB"],[0,"/DHAKA-FLIX-14/Animation%20Movies/%282017%29/Coco%20%282017%29%20720p%20%5BDual%20Audio%5D/Coco%20%282017%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.05 GB"],[0,"/DHAKA-FLIX-14/Animation%20Movies%20%281080p%29/Coco%20%282017%29%201080p%20%5BDual%20Audio%5D/Coco%20%282017%29%201080p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-HDHub.mkv","1080p","1.73 GB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/075.%20Coco%20%282017%29%201080p%20%5BDual%20Audio%5D/Coco%20%282017%29%201080p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","3.52 GB"]],"490132":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282018%29%201080p/Green%20Book%20%282018%29%201080p/Green.Book.2018.1080p.BluRay.AC3.MkvCage.ws.mkv","1080p","3.31 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282018%29/Green%20Book%20%282018%29%20720p/Green.Book.2018.720p.BRRip.x264.MkvCage.ws.mkv","720p","1.18 GB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/134.%20Green%20Book%20%282018%29%201080p/Green%20Book%20%282018%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-MkvC.mkv","1080p","3.01 GB"]],"263115":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282017%29%201080p/Logan%20%282017%29%201080p%20%5BDual%20Audio%5D/Logan%20%282017%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%207.1%5D%20-OlaM.mkv","1080p","2.7 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282017%29/Logan%20%282017%29%20720p%20%5BDual%20Audio%5D/Logan%20%282017%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%20DD5.1%2BEnglish%205.1%5D%20-%20KartiKing.mkv","720p","1.69 GB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/216.%20Logan%20%282017%29%201080p%20%5BDual%20Audio%5D/Logan%20%282017%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%207.1%5D%20-Olam.mkv","1080p","2.7 GB"]],"359940":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282017%29%201080p/Three%20Billboards%20Outside%20Ebbing%2C%20Missouri%20%282017%29%201080p/Three.Billboards.Outside.Ebbing.Missouri.2017.1080p.BRRip.6C.2.2GB.MkvCage.mkv","1080p","2.25 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282017%29/Three%20Billboards%20Outside%20Ebbing%2C%20Missouri%20%282017%29%20720p%20%5BDual%20Audio%5D/Three%20Billboards%20Outside%20Ebbing%20Missouri%20%282017%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-MsFlix.mkv","720p","1003 MB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/169.%20Three%20Billboards%20Outside%20Ebbing%2C%20Missouri%20%282017%29%201080p%20%5BDual%20Audio%5D/Three%20Billboards%20Outside%20Ebbing%2C%20Missouri%20%282017%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-TDoc.mkv","1080p","3.97 GB"]],"517814":[[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/090.%20Capernaum%20%282018%29%201080p/Capernaum%20%282018%29%20Arabic%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20MSubs-Silence.mkv","1080p","4.82 GB"],[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Other%20Language/Capernaum%20%282018%29%201080p%20%28Lebanon%29/Capharnaum.2018.1080p.BluRay.x264-MkvCage.mkv","1080p","3 GB"]],"76341":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282015%29%201080p/Mad%20Max-Fury%20Road%20%282015%29%201080p/Mad%20Max-Fury%20Road%20%282015%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%207.1%20MSubs-Tigole.mkv","1080p","4.77 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282015%29%201080p/Mad%20Max-Fury%20Road%20%282015%29%201080p/Mad%20Max-Fury%20Road%20%282015%29%20Black%20%26%20Chrome%201080p%20BluRay%20x265%20HEVC%20AAC%207.1%20MSubs-Tigole.mkv","1080p","4.8 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282015%29/Mad%20Max-Fury%20Road%20%282015%29%20720p%20%5BDual%20Audio%5D/Mad%20Max%20Fury%20Road%20%282015%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.21 GB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/199.%20Mad%20Max-Fury%20Road%20%282015%29%201080p%20%5BDual%20Audio%5D/Mad%20Max%20Fury%20Road%20%282015%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","2.77 GB"]],"324786":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282016%29%201080p/Hacksaw%20Ridge%20%282016%29%201080p/Hacksaw.Ridge.2016.1080p.BluRay.6CH.AC3.MkvCage.mkv","1080p","3.38 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282016%29/Hacksaw%20Ridge%20%282016%29%20720p/Hacksaw.Ridge.2016.720p.BluRay.x264.ShAaNiG.mkv","720p","1.25 GB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/190.%20Hacksaw%20Ridge%20%282016%29%201080p/Hacksaw%20Ridge%20%282016%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%207.1%20ESub-Prof.mkv","1080p","4.71 GB"]],"76203":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282013%29%201080p/12%20Years%20a%20Slave%20%282013%29%201080p/12%20Years%20a%20Slave%20%282013%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-afm72.mkv","1080p","6.49 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282013%29%201080p/12%20Years%20a%20Slave%20%282013%29%201080p/12%20Years%20a%20Slave%20%282013%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20MSubs-Tigole.mkv","1080p","2.89 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282013%29/12%20Years%20a%20Slave%20%282013%29%20720p%20%5BDual%20Audio%5D/12%20Years%20a%20Slave%20%282013%29%20720p%20BluRay.mkv","720p","998 MB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282013%29/12%20Years%20a%20Slave%20%282013%29%20720p%20%5BDual%20Audio%5D/12%20Years%20A%20Slave%20%282013%29%20UNRATED%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%20DD2.0%2BEnglish%20DD2.0%5D%20-%20Worldfree4u.mkv","720p","1.08 GB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/183.%2012%20Years%20a%20Slave%20%282013%29%201080p%20%5BDual%20Audio%5D/12%20Years%20a%20Slave%20%282013%29%201080p%20BluRay%20x265%20HEVC%20MSubs%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-OlaM.mkv","1080p","2.31 GB"]],"120467":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282014%29%201080p/The%20Grand%20Budapest%20Hotel%20%282014%29%201080p/The%20Grand%20Budapest%20Hotel%20%282014%29%201080p%20BluRay%20x265%20HEVC%20AAC%205.1%20MSubs-Prof.mkv","1080p","3.74 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282014%29%201080p/The%20Grand%20Budapest%20Hotel%20%282014%29%201080p/The%20Grand%20Budapest%20Hotel%20%282014%29%201080p%20BluRay%20x265%20HEVC%20AAC%205.1%20MSubs-Tigole.mkv","1080p","3.49 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282014%29/The%20Grand%20Budapest%20Hotel%20%282014%29%20720p/The.Grand.Budapest.Hotel.2014.720p.BluRay.x264.YIFY.mp4","720p","760 MB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/186.%20The%20Grand%20Budapest%20Hotel%20%282014%29%201080p/The%20Grand%20Budapest%20Hotel%20%282014%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-Tigole.mkv","1080p","3.49 GB"]],"210577":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282014%29%201080p/Gone%20Girl%20%282014%29%201080p/Gone%20Girl%20%282014%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%207.1%20ESub-afm72.mkv","1080p","4.46 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282014%29%201080p/Gone%20Girl%20%282014%29%201080p/Gone%20Girl%20%282014%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%207.1%20MSubs-Tigole.mkv","1080p","3.56 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282014%29/Gone%20Girl%20%282014%29%20720p/Gone.Girl.2014.720p.BluRay.x264.YIFY.mp4","720p","984 MB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/189.%20Gone%20Girl%20%282014%29%201080p/Gone%20Girl%20%282014%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-mkvC.mkv","1080p","2.76 GB"]],"244786":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282014%29%201080p/Whiplash%20%282014%29%201080p/Whiplash%20%282014%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20MSubs-Tigole.mkv","1080p","2.09 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282014%29%201080p/Whiplash%20%282014%29%201080p/Whiplash%20%282014%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%207.1%20ESub-afm72.mkv","1080p","3.4 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282014%29/Whiplash%20%282014%29%20720p/Whiplash.2014.720p.BluRay.x264.YIFY.mp4","720p","812 MB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/042.%20Whiplash%20%282014%29%201080p/Whiplash%20%282014%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-mkvC.mkv","1080p","1.98 GB"]],"264644":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282015%29%201080p/Room%20%282015%29%201080p%20%5BDual%20Audio%5D/Room%20%282015%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","2.02 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282015%29/Room%20%282015%29%20720p%20%5BDual%20Audio%5D/Room%20%282015%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%202.0%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.22 GB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/213.%20Room%20%282015%29%201080p/Room%20%282015%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20MSubs-Silence.mkv","1080p","4.11 GB"]],"290098":[[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/234.%20The%20Handmaiden%20%282016%29%201080p/The%20Handmaiden%20%282016%29%20Korean%20Extended%201080p%20Bluray%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-Tigole.mkv","1080p","4.18 GB"],[2,"/DHAKA-FLIX-7/Foreign%20Language%20Movies/Korean%20Language/The%20Handmaiden%20%282016%29%201080p/The%20Handmaiden%20%282016%29%20EXTENDED%20Korean%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-Tigole.mkv","1080p","4.18 GB"]],"314365":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282015%29%201080p/Spotlight%20%282015%29%201080p%20%5BDual%20Audio%5D/Spotlight%20%282015%29%201080p%20BluRay%20x265%20HEVC%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","1080p","2.23 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282015%29/Spotlight%20%282015%29%20720p%20%5BDual%20Audio%5D/Spotlight%20%282015%29%20720p%20BluRay%20x264%20ESub%20%5BDual%20Audio%5D%5BHindi%205.1%2BEnglish%205.1%5D%20-mkvC.mkv","720p","1.34 GB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/217.%20Spotlight%20%282015%29%201080p/Spotlight%20%282015%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-Silence.mkv","1080p","5.44 GB"]],"96721":[[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282013%29%201080p/Rush%20%282013%29%201080p/Rush%20%282013%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20ESub-MkvCage.mkv","1080p","3 GB"],[0,"/DHAKA-FLIX-14/English%20Movies%20%281080p%29/%282013%29%201080p/Rush%20%282013%29%201080p/Rush%20%282013%29%201080p%20BluRay%20x265%20HEVC%2010bit%20AAC%205.1%20MSubs-Tigole.mkv","1080p","4.07 GB"],[2,"/DHAKA-FLIX-7/English%20Movies/%282013%29/Rush%20%282013%29%20720p/Rush%20%282013%29%20.mp4","720p","871 MB"],[0,"/DHAKA-FLIX-14/IMDb%20Top-250%20Movies/228.%20Rush%20%282013%29%201080p/Rush%20%282013%29%201080p%20BluRay%20x265%20HEVC%2010bit%20EAC3%205.1%20ESub-SAMPA.mkv","1080p","6.02 GB"]],"1810545":[[2,"/DHAKA-FLIX-7/English%20Movies/%282018%29/2050%20%282018%29%20720p%20WEBRip/2050.2018.720p.WEBRip.800MB.x264-GalaxyRG.mkv","720p","797 MB"]]}', t: '{"36":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20M%20%20%E2%80%94%20%20R/Medium%20%28TV%20Series%202005%E2%80%932011%29%20720p/Season%201/Medium.S01E01.Pilot.720p.WEB-HD.x264.300MB-Pahe.in.mkv","720p","300 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20M%20%20%E2%80%94%20%20R/Medium%20%28TV%20Series%202005%E2%80%932011%29%20720p/Season%201/Medium.S01E02.Suspicions.and.Certainties.720p.WEB-HD.x264.300MB-Pahe.in.mkv","720p","300 MB"]]},"45":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/Top%20Gear%20%28TV%20Talk-Show%202002%E2%80%93%20%29/Season%2001/Top%20Gear%20-%2001x01%20-%202002.10.20.avi","HD","351 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/Top%20Gear%20%28TV%20Talk-Show%202002%E2%80%93%20%29/Season%2001/Top%20Gear%20-%2001x02%20-%202002.10.27.avi","HD","350 MB"]]},"52":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/That%20%2770s%20Show%20%28TV%20Series%201998%E2%80%932006%29%201080p/Season%201/That.70s.Show.S01E01.1080p.BluRay.x265-RARBG.mp4","1080p","359 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/That%20%2770s%20Show%20%28TV%20Series%201998%E2%80%932006%29%201080p/Season%201/That.70s.Show.S01E02.1080p.BluRay.x265-RARBG.mp4","1080p","360 MB"]]},"95":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Buffy%20the%20Vampire%20Slayer%20%28TV%20Series%201997%E2%80%932003%29%20720p/Season%2001/Buffy.the.Vampire.Slayer.S01E01.720p.AMZN.WEBRip.x264-GalaxyTV.mkv","720p","379 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Buffy%20the%20Vampire%20Slayer%20%28TV%20Series%201997%E2%80%932003%29%20720p/Season%2001/Buffy.the.Vampire.Slayer.S01E02.720p.AMZN.WEBRip.x264-GalaxyTV.mkv","720p","332 MB"]]},"141":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Cheers%20%28TV%20Series%201982%E2%80%931993%29%20720p/Season%2001/Cheers.S01E01.720p.WEB.x264-GalaxyTV.mkv","720p","178 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Cheers%20%28TV%20Series%201982%E2%80%931993%29%20720p/Season%2001/Cheers.S01E02.720p.WEB.x264-GalaxyTV.mkv","720p","178 MB"]]},"155":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%98%85%20%200%20%20%E2%80%94%20%209/3rd%20Rock%20from%20the%20Sun%20%28TV%20Series%201996%E2%80%932001%29%20720p/Season%201/3rd.Rock.from.the.Sun.S01E01.Brains.and.Eggs.720p.WEB-HD.x264.175MB-Pahe.in.mkv","720p","176 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%98%85%20%200%20%20%E2%80%94%20%209/3rd%20Rock%20from%20the%20Sun%20%28TV%20Series%201996%E2%80%932001%29%20720p/Season%201/3rd.Rock.from.the.Sun.S01E02.Post.Nasal.Dick.720p.WEB-HD.x264.175MB-Pahe.in.mkv","720p","176 MB"]]},"186":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/Weeds%20%28TV%20Series%202005%E2%80%932012%29%20720p/Season%201/Weeds.S01E01.720p.5.1Ch.BluRay.ReEnc-DeeJayAhmed.mkv","720p","257 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/Weeds%20%28TV%20Series%202005%E2%80%932012%29%20720p/Season%201/Weeds.S01E02.720p.5.1Ch.BluRay.ReEnc-DeeJayAhmed.mkv","720p","246 MB"]]},"269":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20M%20%20%E2%80%94%20%20R/One%20Tree%20Hill%20%28TV%20Series%202003%E2%80%932012%29%20720p/Season%2001/One.Tree.Hill.S01E01.720p.WEB-DL.x264.300MB-Pahe.in.mkv","720p","301 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20M%20%20%E2%80%94%20%20R/One%20Tree%20Hill%20%28TV%20Series%202003%E2%80%932012%29%20720p/Season%2001/One.Tree.Hill.S01E02.720p.WEB-DL.x264.300MB-Pahe.in.mkv","720p","301 MB"]]},"341":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Brothers%20%26%20Sisters%20%28TV%20Series%202006%E2%80%932011%29%20720p/Season%201/Brothers.%26.Sisters.S01E01.Patriarchy.720p.WEB-DL.x264-Pahe.in.mkv","720p","300 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Brothers%20%26%20Sisters%20%28TV%20Series%202006%E2%80%932011%29%20720p/Season%201/Brothers.%26.Sisters.S01E02.An.Act.of.Will.720p.WEB-DL.x264-Pahe.in.mkv","720p","300 MB"]]},"549":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Law%20%26%20Order%20%28TV%20Series%201990%E2%80%93%20%29%20720p/Season%2001/Law%20%26%20Order%20%281990%29%20-%20S01E01%20-%20Prescription%20for%20Death%20%28720p%20WEB-DL%20x265%20ImE%29.mkv","720p","734 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Law%20%26%20Order%20%28TV%20Series%201990%E2%80%93%20%29%20720p/Season%2001/Law%20%26%20Order%20%281990%29%20-%20S01E02%20-%20Subterranean%20Homeboy%20Blues%20%28720p%20WEB-DL%20x265%20ImE%29.mkv","720p","725 MB"]]},"578":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20M%20%20%E2%80%94%20%20R/Numb3rs%20%28TV%20Series%202005%E2%80%932010%29%20720p/Season%201/Numb3rs.S01E01.720p.WEB-HD.x264-Pahe.in.mkv","720p","350 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20M%20%20%E2%80%94%20%20R/Numb3rs%20%28TV%20Series%202005%E2%80%932010%29%20720p/Season%201/Numb3rs.S01E02.720p.WEB-HD.x264-Pahe.in.mkv","720p","350 MB"]]},"580":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/Star%20Trek-Deep%20Space%20Nine%20%28TV%20Series%201993%E2%80%931999%29%201080p/Season%201/DS9%20S01E01%20Emissary%20%20%5B1080p%20x265%2010bit%20Joy%5D.mkv","1080p","903 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/Star%20Trek-Deep%20Space%20Nine%20%28TV%20Series%201993%E2%80%931999%29%201080p/Season%201/DS9%20S01E02%20Past%20Prologue%20%20%5B1080p%20x265%2010bit%20Joy%5D.mkv","1080p","452 MB"]]},"655":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/Star%20Trek-The%20Next%20Generation%20%28TV%20Series%201987%E2%80%931994%29%201080p/Season%201/Star%20Trek%20TNG%20S01E01%E2%80%93E02%20Encounter%20at%20Farpoint%201080p%20BluRay%20x265%20HEVC%2010bit%205.1%20MSubs-Joy.mkv","1080p","1.04 GB"]]},"688":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/The%20West%20Wing%20%28TV%20Series%201999%E2%80%932006%29%201080p/Season%201/The%20West%20Wing%2001x01%20Pilot%201080p%20WEB-DL%20x265%20HEVC%2010bit%20ESub-BShare.mkv","1080p","458 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/The%20West%20Wing%20%28TV%20Series%201999%E2%80%932006%29%201080p/Season%201/The%20West%20Wing%2001x02%20Post%20Hoc%2C%20Ergo%20Propter%20Hoc%201080p%20WEB-DL%20x265%20HEVC%2010bit%20ESub-BShare.mkv","1080p","419 MB"]]},"693":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Desperate%20Housewives%20%28TV%20Series%202004%E2%80%932012%29%20720p/Season%201/Desperate.Housewives.S01E01.720p.WEB-HD.x264.300MB-Pahe.in.mkv","720p","301 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Desperate%20Housewives%20%28TV%20Series%202004%E2%80%932012%29%20720p/Season%201/Desperate.Housewives.S01E02.720p.WEB-HD.x264.300MB-Pahe.in.mkv","720p","300 MB"]]},"1100":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/How%20I%20Met%20Your%20Mother%20%28TV%20Series%202005%E2%80%932014%29%201080p/Season%2001/How%20I%20Met%20Your%20Mother%20%282005%29%20-%20S01E01%20-%20Pilot%20%281080p%20AMZN%20WEB-DL%20x265%20Silence%29.mkv","1080p","375 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/How%20I%20Met%20Your%20Mother%20%28TV%20Series%202005%E2%80%932014%29%201080p/Season%2001/How%20I%20Met%20Your%20Mother%20%282005%29%20-%20S01E02%20-%20Purple%20Giraffe%20%281080p%20AMZN%20WEB-DL%20x265%20Silence%29.mkv","1080p","467 MB"]]},"1395":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Gossip%20Girl%20%28TV%20Series%202007%E2%80%932012%29%20720p/Season%201/Gossip.Girl.S01E01.720p.WEB-HD.x264.300MB-Pahe.in.mkv","720p","300 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Gossip%20Girl%20%28TV%20Series%202007%E2%80%932012%29%20720p/Season%201/Gossip.Girl.S01E02.720p.WEB-HD.x264.300MB-Pahe.in.mkv","720p","301 MB"]]},"1400":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/Seinfeld%20%28TV%20Series%201989%E2%80%931998%29%201080p/Season%201/Seinfeld.S01E01.The.Seinfeld.Chronicles.1080p.HEVC.x265.10bit.Bearfish.mkv","1080p","550 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/Seinfeld%20%28TV%20Series%201989%E2%80%931998%29%201080p/Season%201/Seinfeld.S01E02.The.Stake.Out.1080p.HEVC.x265.10bit.Bearfish.mkv","1080p","545 MB"]]},"1402":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/The%20Walking%20Dead%20%28TV%20Series%202010%E2%80%932022%29%201080p/Season%2001/The%20Walking%20Dead%20S01E01%20Days%20Gone%20Bye%20%281080p%20x265%20Joy%29.mkv","1080p","813 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/The%20Walking%20Dead%20%28TV%20Series%202010%E2%80%932022%29%201080p/Season%2001/The%20Walking%20Dead%20S01E02%20Guts%20%281080p%20x265%20Joy%29.mkv","1080p","542 MB"]]},"1403":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Agents%20of%20S.H.I.E.L.D.%20%28TV%20Series%202013%E2%80%932020%29%201080p/Season%201/Marvels.Agents.of.S.H.I.E.L.D.S01E01.1080p.BluRay.x265.HEVC.6CH-MRN.mkv","1080p","596 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Agents%20of%20S.H.I.E.L.D.%20%28TV%20Series%202013%E2%80%932020%29%201080p/Season%201/Marvels.Agents.of.S.H.I.E.L.D.S01E02.1080p.BluRay.x265.HEVC.6CH-MRN.mkv","1080p","558 MB"]]},"1408":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/House%20M.D.%20%28TV%20Series%202004%E2%80%932012%29%201080p/Season%201/House%2C%20M.D.%20S01E01%20Pilot%20-%20Everybody%20Lies%20%20%281080p%20x265%2010bit%20Joy%29.mkv","1080p","458 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/House%20M.D.%20%28TV%20Series%202004%E2%80%932012%29%201080p/Season%201/House%2C%20M.D.%20S01E02%20Paternity%20%20%281080p%20x265%2010bit%20Joy%29.mkv","1080p","455 MB"]]},"1411":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20M%20%20%E2%80%94%20%20R/Person%20of%20Interest%20%28TV%20Series%202011%E2%80%932016%29%201080p/Season%201/Person.of.Interest.S01E01.Extended.BluRay.1080p.10bit.5.1.x265.HEVC-Qman%5BUTR%5D.mkv","1080p","1.15 GB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20M%20%20%E2%80%94%20%20R/Person%20of%20Interest%20%28TV%20Series%202011%E2%80%932016%29%201080p/Season%201/Person.of.Interest.S01E02.BluRay.1080p.10bit.5.1.x265.HEVC-Qman%5BUTR%5D.mkv","1080p","786 MB"]]},"1413":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/American%20Horror%20Story%20%28TV%20Series%202011%E2%80%93%20%29%201080p/Season%2001/American.Horror.Story.S01E01.Pilot.1080p.10bit.BluRay.x265.HEVC.AAC5.1.Esub-RARBG.mkv","1080p","852 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/American%20Horror%20Story%20%28TV%20Series%202011%E2%80%93%20%29%201080p/Season%2001/American.Horror.Story.S01E02.Home.Invasion.1080p.10bit.BluRay.x265.HEVC.AAC5.1.Esub-RARBG.mkv","1080p","691 MB"]]},"1415":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Elementary%20%28TV%20Series%202012%E2%80%932019%29%20720p/Season%2001/Elementary.S01E01.Pilot.720p.WEB-HD.x264.300MB-Pahe.in.mkv","720p","301 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Elementary%20%28TV%20Series%202012%E2%80%932019%29%20720p/Season%2001/Elementary.S01E02.While.You.Were.Sleeping.720p.WEB-HD.x264.300MB-Pahe.in.mkv","720p","300 MB"]]},"1416":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Grey%27s%20Anatomy%20%28TV%20Series%202005%E2%80%93%20%29%20720p/Season%2001/Grey%27s.Anatomy.S01E01.720p.WEB-HD.x264.350MB-Pahe.in.mkv","720p","351 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Grey%27s%20Anatomy%20%28TV%20Series%202005%E2%80%93%20%29%20720p/Season%2001/Grey%27s.Anatomy.S01E02.720p.WEB-HD.x264.350MB-Pahe.in.mkv","720p","351 MB"]]},"1417":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Glee%20%28TV%20Series%202009%E2%80%932015%29%20720p/Season%201/Glee.S01E01.720p.BluRay.x264.350MB-Pahe.in.mkv","720p","351 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Glee%20%28TV%20Series%202009%E2%80%932015%29%20720p/Season%201/Glee.S01E02.720p.BluRay.x264.300MB-Pahe.in.mkv","720p","301 MB"]]},"1418":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/The%20Big%20Bang%20Theory%20%28TV%20Series%202007%E2%80%932019%29%201080p/Season%2001/The%20Big%20Bang%20Theory%20S01E01%20Pilot%20%281080p%20x265%2010bit%20Joy%29.mkv","1080p","180 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/The%20Big%20Bang%20Theory%20%28TV%20Series%202007%E2%80%932019%29%201080p/Season%2001/The%20Big%20Bang%20Theory%20S01E02%20The%20Big%20Bran%20Hypothesis%20%281080p%20x265%2010bit%20Joy%29.mkv","1080p","169 MB"]]},"1419":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Castle%20%28TV%20Series%202009%E2%80%932016%29%201080p/Season%201/Castle%20S01E01%20Flowers%20For%20Your%20Grave%20%20%281080p%20x265%2010bit%20Joy%29.mkv","1080p","340 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Castle%20%28TV%20Series%202009%E2%80%932016%29%201080p/Season%201/Castle%20S01E02%20Nanny%20McDead%20%20%281080p%20x265%2010bit%20Joy%29.mkv","1080p","327 MB"]]},"1420":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20M%20%20%E2%80%94%20%20R/New%20Girl%20%28TV%20Series%202011%E2%80%932018%29%201080p/Season%201/New.Girl.S01E01.Pilot.1080p.WEB-DL.x265.10bit.AC3.5.1-RCVR%5BUTR%5D.mkv","1080p","258 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20M%20%20%E2%80%94%20%20R/New%20Girl%20%28TV%20Series%202011%E2%80%932018%29%201080p/Season%201/New.Girl.S01E02.Kryptonite.1080p.WEB-DL.x265.10bit.AC3.5.1-RCVR%5BUTR%5D.mkv","1080p","341 MB"]]},"1421":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20M%20%20%E2%80%94%20%20R/Modern%20Family%20%28TV%20Series%202009%E2%80%932020%29%201080p/Season%2001/Modern%20Family%20S01E01%20Pilot%20%20%281080p%20x265%2010bit%20Joy%29.mkv","1080p","227 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20M%20%20%E2%80%94%20%20R/Modern%20Family%20%28TV%20Series%202009%E2%80%932020%29%201080p/Season%2001/Modern%20Family%20S01E02%20The%20Bicycle%20Thief%20%20%281080p%20x265%2010bit%20Joy%29.mkv","1080p","208 MB"]]},"1422":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/The%20Middle%20%28TV%20Series%202009%E2%80%932018%29%20720p/Season%201/The.Middle.S01E01.720p.WEB-HD.x264.150MB-Pahe.in.mkv","720p","151 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/The%20Middle%20%28TV%20Series%202009%E2%80%932018%29%20720p/Season%201/The.Middle.S01E02.720p.WEB-HD.x264.150MB-Pahe.in.mkv","720p","151 MB"]]},"1431":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/CSI-Crime%20Scene%20Investigation%20%28TV%20Series%202000%E2%80%932015%29%20720p/Season%2001/CSI.S01E01.Pilot.720p.BluRay.x264-Pahe.in.mkv","720p","325 MB"],[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/CSI-Crime%20Scene%20Investigation%20%28TV%20Series%202000%E2%80%932015%29%20720p/Season%2001/CSI.S01E01.Pilot.Directors.Cut.720p.BluRay.x264-Pahe.in.mkv","720p","350 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/CSI-Crime%20Scene%20Investigation%20%28TV%20Series%202000%E2%80%932015%29%20720p/Season%2001/CSI.S01E02.Cool.Change.720p.BluRay.x264-Pahe.in.mkv","720p","326 MB"]]},"1435":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/The%20Good%20Wife%20%28TV%20Series%202009%E2%80%932016%29%201080p/Season%201/The.Good.Wife.S01E01.Pilot.1080p.10bit.AMZN.WEB-DL.AAC5.1.HEVC-Vyndros.mkv","1080p","786 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/The%20Good%20Wife%20%28TV%20Series%202009%E2%80%932016%29%201080p/Season%201/The.Good.Wife.S01E02.Stripped.1080p.10bit.AMZN.WEB-DL.AAC5.1.HEVC-Vyndros.mkv","1080p","1.4 GB"]]},"1447":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20M%20%20%E2%80%94%20%20R/Psych%20%28TV%20Series%202006%E2%80%932014%29%20720p/Season%201/Psych.S01E01.720p.WEB-DL.x264.450MB-Pahe.in.mkv","720p","450 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20M%20%20%E2%80%94%20%20R/Psych%20%28TV%20Series%202006%E2%80%932014%29%20720p/Season%201/Psych.S01E02.720p.WEB-DL.x264.300MB-Pahe.in.mkv","720p","301 MB"]]},"1450":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/The%20Closer%20%28TV%20Series%202005%E2%80%932012%29%20720p/Season%201/The.Closer.S01E01.Pilot.720p.WEB-DL.x264-Pahe.in.mkv","720p","365 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/The%20Closer%20%28TV%20Series%202005%E2%80%932012%29%20720p/Season%201/The.Closer.S01E02.About.Face.720p.WEB-DL.x264-Pahe.in.mkv","720p","326 MB"]]},"1558":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Home%20Improvement%20%28TV%20Series%201991%E2%80%931999%29%20480p/Season%201/Home%20Improvement%20%281991%29%20-%20S01E01%20-%20Pilot%20%28480p%20DVD%20x265%20Panda%29.mkv","480p","238 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Home%20Improvement%20%28TV%20Series%201991%E2%80%931999%29%20480p/Season%201/Home%20Improvement%20%281991%29%20-%20S01E02%20-%20Mow%20Better%20Blues%20%28480p%20DVD%20x265%20Panda%29.mkv","480p","231 MB"]]},"1606":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Ghost%20Whisperer%20%28TV%20Series%202005%E2%80%932010%29%20720p/Season%201/Ghost.Whisperer.S01E01.720p.WEB-HD.x264.300MB-Pahe.in.mkv","720p","300 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Ghost%20Whisperer%20%28TV%20Series%202005%E2%80%932010%29%20720p/Season%201/Ghost.Whisperer.S01E02.720p.WEB-HD.x264.300MB-Pahe.in.mkv","720p","300 MB"]]},"1620":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/CSI-Miami%20%28TV%20Series%202002%E2%80%932012%29%20720p/Season%2001/CSI.Miami.S01E01.720p.WEB-HD.x264.325MB-Pahe.in.mkv","720p","325 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/CSI-Miami%20%28TV%20Series%202002%E2%80%932012%29%20720p/Season%2001/CSI.Miami.S01E02.720p.WEB-HD.x264.325MB-Pahe.in.mkv","720p","325 MB"]]},"1622":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/Supernatural%20%28TV%20Series%202005%E2%80%932020%29%201080p/Season%2001/Supernatural%20S01E01%20Pilot%20%20%5B1080p%20x265%2010bit%20Joy%5D.mkv","1080p","461 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/Supernatural%20%28TV%20Series%202005%E2%80%932020%29%201080p/Season%2001/Supernatural%20S01E02%20Wendigo%20%20%5B1080p%20x265%2010bit%20Joy%5D.mkv","1080p","428 MB"]]},"1660":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/I%20Dream%20of%20Jeannie%20%28TV%20Series%201965%E2%80%931970%29%20720p/Season%2001/I%20Dream%20of%20Jeannie%20S01E01%20720p%20BluRay%20AAC%202.0%20ESubs%20x264%20-%20mkvAnime.mkv","720p","288 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/I%20Dream%20of%20Jeannie%20%28TV%20Series%201965%E2%80%931970%29%20720p/Season%2001/I%20Dream%20of%20Jeannie%20S01E02%20720p%20BluRay%20AAC%202.0%20ESubs%20x264%20-%20mkvAnime.mkv","720p","287 MB"]]},"1668":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Friends%20%28TV%20Series%201994%E2%80%932004%29%201080p/Season%2001/Friends%20S01E01%20The%20One%20Where%20It%20All%20Began%20%20%281080p%20x265%2010bit%20Joy%29.mkv","1080p","271 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Friends%20%28TV%20Series%201994%E2%80%932004%29%201080p/Season%2001/Friends%20S01E02%20The%20One%20With%20the%20Sonogram%20at%20the%20End%20%20%281080p%20x265%2010bit%20Joy%29.mkv","1080p","260 MB"]]},"1695":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20M%20%20%E2%80%94%20%20R/Monk%20%28TV%20Series%202002%E2%80%932009%29%201080p/Season%201/Monk%20S01E01%E2%80%93E02%20Mr.%20Monk%20and%20the%20Candidate%20%20%5B1080p%20x265%2010bit%20Joy%5D.mkv","1080p","769 MB"]]},"1705":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Fringe%20%28TV%20Series%202008%E2%80%932013%29%20720p/Season%201/fri.s01e01.br720p.550mb-PaHe.in.mkv","720p","550 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Fringe%20%28TV%20Series%202008%E2%80%932013%29%20720p/Season%201/fri.s01e02.br720p.350mb-PaHe.in.mkv","720p","350 MB"]]},"1739":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/According%20to%20Jim%20%28TV%20Series%202001%E2%80%932009%29%20720p/Season%201/According.to.Jim.S01E01.720p.WEB-DL.x264.150MB-Pahe.in.mkv","720p","151 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/According%20to%20Jim%20%28TV%20Series%202001%E2%80%932009%29%20720p/Season%201/According.to.Jim.S01E02.720p.WEB-DL.x264.150MB-Pahe.in.mkv","720p","151 MB"]]},"1777":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Boy%20Meets%20World%20%28TV%20Series%201993%E2%80%932000%29%20480p/Season%201/Boy%20Meets%20World%20S01E01%20Pilot%20480p%20DVDRip%20x265%20HEVC%2010bit%20ESub-Panda.mkv","480p","215 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A5%20%20A%20%20%E2%80%94%20%20L/Boy%20Meets%20World%20%28TV%20Series%201993%E2%80%932000%29%20480p/Season%201/Boy%20Meets%20World%20S01E02%20On%20the%20Fence%20480p%20DVDRip%20x265%20HEVC%2010bit%20ESub-Panda.mkv","480p","205 MB"]]},"1855":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/Star%20Trek-Voyager%20%28TV%20Series%201995%E2%80%932001%29%201080p/Season%201/Voyager%20S01E01%E2%80%93E02%20Caretaker%20Part%201%20%2B%20Part%202%20%20%5B1080p%20x265%2010bit%20Joy%5D.mkv","1080p","1004 MB"]]},"1892":{"1-1":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/The%20Fresh%20Prince%20of%20Bel-Air%20%28TV%20Series%201990%E2%80%931996%29%20720p/Season%201/The.Fresh.Prince.Of.Bel-Air.S01E01.720p.x265.English.Esubs.MoviesVerse.cc.mkv","720p","116 MB"]],"1-2":[[1,"/DHAKA-FLIX-12/TV-WEB-Series/TV%20Series%20%E2%99%A6%20%20S%20%20%E2%80%94%20%20Z/The%20Fresh%20Prince%20of%20Bel-Air%20%28TV%20Series%201990%E2%80%931996%29%20720p/Season%201/The.Fresh.Prince.Of.Bel-Air.S01E02.720p.x265.English.Esubs.MoviesVerse.cc.mkv","720p","125 MB"]]}}' } };

// src/bdix-dhakaflix/constants.js
var DEBUG = false;
var TMDB_API_KEY = "e80ea2a38c45dc7aaccf08b1babcd3a7";
var FALLBACK_TMDB_KEY = "e6333b32409e02a4a6eba6fb7ff866bb";
var USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
var REQUEST_TIMEOUT_MS = 2500;
var TMDB_TIMEOUT_MS = 2500;
var SERVERS = [
  {
    id: "14",
    name: "DhakaFlix 14",
    mainUrl: "http://172.16.50.14",
    serverName: "DHAKA-FLIX-14",
    mediaTypes: ["movie", "tv"],
    categories: ["english_movie", "hindi_movie", "south_movie", "animation_movie", "korean_tv"],
    tvKeywords: [
      "KOREAN TV & WEB Series",
      "KOREAN%20TV%20%26%20WEB%20Series",
      "TV-WEB-Series"
    ],
    description: "Main Movies & Korean / Web Series"
  },
  {
    id: "12",
    name: "DhakaFlix 12",
    mainUrl: "http://172.16.50.12",
    serverName: "DHAKA-FLIX-12",
    mediaTypes: ["tv"],
    categories: ["western_tv", "all_tv"],
    tvKeywords: ["TV-WEB-Series"],
    description: "Dedicated TV & Web Series Server (0-9, A-L, M-R, S-Z)"
  },
  {
    id: "7",
    name: "DhakaFlix 7",
    mainUrl: "http://172.16.50.7",
    serverName: "DHAKA-FLIX-7",
    mediaTypes: ["movie"],
    categories: ["english_movie", "foreign_movie", "bangla_movie", "3d_movie"],
    tvKeywords: [],
    description: "English & Foreign Language Movies (3D, Japanese, Korean, Bangla, etc.)"
  },
  {
    id: "9",
    name: "DhakaFlix 9",
    mainUrl: "http://172.16.50.9",
    serverName: "DHAKA-FLIX-9",
    mediaTypes: ["movie", "tv"],
    categories: ["anime_tv", "korean_tv", "doc", "wwe"],
    tvKeywords: ["Awards", "WWE", "KOREAN", "Documentary", "Anime"],
    description: "Anime, Cartoons, Documentaries, WWE & Awards"
  }
];
var VIDEO_EXTENSIONS = [".mkv", ".mp4", ".m4v", ".avi", ".webm", ".ts"];

// src/bdix-dhakaflix/utils.js
function cleanTitle(title) {
  if (!title) return "";
  return title.replace(/^\d{1,3}\.\s+/, "").replace(/\s*\([^)]*?\d{4}.*?\).*$/, "").replace(/\s+/g, " ").trim();
}
function nameFromUrl(href) {
  if (!href) return "";
  let end = href.length;
  while (end && href[end - 1] === "/") end--;
  const name = href.slice(href.lastIndexOf("/", end - 1) + 1, end);
  if (!name.includes("%")) return name;
  try {
    return decodeURIComponent(name);
  } catch (e) {
    return name;
  }
}
function safeEncodeUriSegment(segment) {
  if (!segment) return "";
  let decoded = segment;
  try {
    decoded = decodeURIComponent(segment);
  } catch (e) {
  }
  return encodeURIComponent(decoded).replace(/[!'()*]/g, (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase());
}
function normalizeStreamUrl(baseUrl, rawPath) {
  if (!rawPath) return "";
  let fullUrl = rawPath.startsWith("http://") || rawPath.startsWith("https://") ? rawPath : `${baseUrl.replace(/\/+$/, "")}/${rawPath.replace(/^\/+/, "")}`;
  const sanitizedUrl = fullUrl.replace(/#/g, "%23");
  const match = sanitizedUrl.match(/^(https?:\/\/[^\/]+)(\/[^?]*)?(\?.*)?$/);
  if (!match) return sanitizedUrl;
  const origin = match[1];
  const pathname = match[2] || "/";
  const search = match[3] || "";
  const encodedPath = pathname.split("/").map(safeEncodeUriSegment).join("/");
  return `${origin}${encodedPath}${search}`;
}
function isVideoFile(pathOrName) {
  if (!pathOrName) return false;
  const query = pathOrName.indexOf("?");
  const path = query < 0 ? pathOrName : pathOrName.slice(0, query);
  const dot = path.lastIndexOf(".");
  return dot >= 0 && path.length - dot <= 5 && VIDEO_EXTENSIONS.includes(path.slice(dot).toLowerCase());
}
function cleanFileName(fileName) {
  if (!fileName) return "Direct Video Stream";
  let name = fileName;
  try {
    name = decodeURIComponent(fileName);
  } catch (e) {
  }
  name = name.replace(/\.(mkv|mp4|m4v|avi|webm|ts)$/i, "");
  name = name.replace(/[._]/g, " ").replace(/\s+/g, " ").trim();
  return name;
}
function generateSearchQueries(title, originalTitle, year) {
  const queries = /* @__PURE__ */ new Set();
  if (!title) return [];
  const cleaned = cleanTitle(title).replace(/[\\/:*?"<>|]+/g, " ").replace(/\s+/g, " ").trim();
  if (cleaned) queries.add(cleaned);
  if (title.includes(":")) {
    const parts = title.split(":");
    if (parts[0].trim()) queries.add(cleanTitle(parts[0].trim()));
    queries.add(title.replace(/:/g, " ").replace(/\s+/g, " ").trim());
  }
  if (title.includes("&")) {
    queries.add(title.replace(/&/g, "and").replace(/\s+/g, " ").trim());
  } else if (/\band\b/i.test(title)) {
    queries.add(title.replace(/\band\b/gi, "&").replace(/\s+/g, " ").trim());
  }
  if (originalTitle && originalTitle !== title) {
    const cleanOrig = cleanTitle(originalTitle);
    if (cleanOrig) {
      queries.add(cleanOrig);
    }
  }
  const stripped = cleaned.replace(/&/g, " and ").replace(/[.,!?'’()\[\]_-]+/g, " ").replace(/\s+/g, " ").trim();
  if (stripped) queries.add(stripped);
  if (queries.size === 1 && year && !cleaned.includes(year)) queries.add(cleaned + " " + year);
  return Array.from(queries).filter(Boolean);
}
var pending = /* @__PURE__ */ new Map();
function fetchData(_0) {
  return __async(this, arguments, function* (url, options = {}, timeoutMs = REQUEST_TIMEOUT_MS, format = "json", lookup) {
    if (lookup && lookup.closed(true)) return null;
    const key = JSON.stringify([url, options.method, options.body, format, timeoutMs]);
    let job = pending.get(key);
    if (!job) {
      job = { users: 0 };
      job.body = readBody(job, url, options, timeoutMs, format);
      pending.set(key, job);
    }
    job.users++;
    try {
      return yield lookup ? Promise.race([job.body, lookup.stopped]) : job.body;
    } finally {
      if (--job.users === 0) {
        pending.delete(key);
        if (job.cancel) job.cancel();
      }
    }
  });
}
function readBody(job, url, options, timeoutMs, format) {
  return __async(this, null, function* () {
    const headers = Object.assign({ "User-Agent": USER_AGENT, Accept: "*/*" }, options.headers);
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    const init = Object.assign({}, options, { headers });
    if (controller) init.signal = controller.signal;
    const request = fetch(url, init).then((response) => {
      if (format === "status") return response.status;
      if (response.status === 0 || response.status === 429 || response.status >= 500) {
        throw new Error("Provider unavailable: " + response.status);
      }
      return response.ok ? response[format]() : null;
    });
    let timer;
    const interrupt = new Promise((resolve, reject) => {
      job.cancel = () => {
        resolve(null);
        if (controller) controller.abort();
      };
      if (typeof setTimeout === "function" && typeof clearTimeout === "function") {
        timer = setTimeout(() => {
          reject(new Error("Provider request timed out"));
          if (controller) controller.abort();
        }, timeoutMs);
      }
    });
    try {
      return yield Promise.race([request, interrupt]);
    } finally {
      job.cancel = null;
      if (timer !== void 0) clearTimeout(timer);
    }
  });
}

// src/bdix-dhakaflix/parser.js
function parseSizeToBytes(sizeInput) {
  if (typeof sizeInput === "number" && !isNaN(sizeInput) && sizeInput > 0) {
    return Math.round(sizeInput);
  }
  if (typeof sizeInput !== "string") return null;
  const clean = sizeInput.trim().replace(/,/g, "");
  const match = clean.match(/^([0-9.]+)\s*([KMGT]?B?)$/i);
  if (!match) return null;
  const val = parseFloat(match[1]);
  if (isNaN(val) || val <= 0) return null;
  const unit = (match[2] || "").toUpperCase();
  if (unit === "TB" || unit === "T") {
    return Math.round(val * 1024 * 1024 * 1024 * 1024);
  }
  if (unit === "GB" || unit === "G") {
    return Math.round(val * 1024 * 1024 * 1024);
  }
  if (unit === "MB" || unit === "M") {
    return Math.round(val * 1024 * 1024);
  }
  if (unit === "KB" || unit === "K") {
    return Math.round(val * 1024);
  }
  if (val > 1e5) {
    return Math.round(val);
  }
  return null;
}
function formatBytes(bytes) {
  if (typeof bytes !== "number" || isNaN(bytes) || bytes <= 0) return null;
  const gb = bytes / (1024 * 1024 * 1024);
  if (gb >= 1) {
    const formatted = gb >= 10 ? gb.toFixed(1) : gb.toFixed(2);
    return `${parseFloat(formatted)} GB`;
  }
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) {
    return `${Math.round(mb)} MB`;
  }
  const kb = bytes / 1024;
  return `${Math.round(kb)} KB`;
}
function resolutionIn(name) {
  if (/\b(?:2160p|4k|uhd)\b/i.test(name)) return "4K";
  if (/\b(?:1080p|1080i|fhd)\b/i.test(name)) return "1080p";
  if (/\b720p\b/i.test(name)) return "720p";
  if (/\b(?:480p|576p|sd)\b/i.test(name)) return "480p";
  if (/\b(?:cam|hdcam|telesync|tc)\b/i.test(name)) return "CAM";
  return null;
}
function parseMediaMetadata(filePathOrUrl, sizeInput = null, indexedQuality = null) {
  let fullPath = filePathOrUrl || "";
  try {
    fullPath = decodeURIComponent(fullPath);
  } catch (e) {
  }
  const rawFileName = nameFromUrl(fullPath);
  const searchStr = fullPath.toLowerCase();
  const fileStr = rawFileName.toLowerCase();
  const parentResolution = () => {
    const folders = fullPath.split("/");
    folders.pop();
    while (folders.length) {
      const resolved = resolutionIn(folders.pop());
      if (resolved) return resolved;
    }
    return "HD";
  };
  const resolution = resolutionIn(fileStr) || resolutionIn(indexedQuality || "") || parentResolution();
  let source = null;
  if (/\b(remux|bdremux)\b/i.test(fileStr)) {
    source = "REMUX";
  } else if (/\b(bluray|blu[- ]ray|bdrip|brrip)\b/i.test(fileStr)) {
    source = "BluRay";
  } else if (/\b(web[- ]dl|webdl|amzn[- ]web|nf[- ]web|dsnp[- ]web|hmax[- ]web)\b/i.test(fileStr)) {
    source = "WEB-DL";
  } else if (/\b(webrip|web[- ]rip)\b/i.test(fileStr)) {
    source = "WEBRip";
  } else if (/\b(hdrip|hdtv)\b/i.test(fileStr)) {
    source = "HDRip";
  } else if (/\b(dvdrip|dvd[- ]rip|dvd)\b/i.test(fileStr)) {
    source = "DVDRip";
  } else if (/\b(cam|hdcam|telesync)\b/i.test(fileStr)) {
    source = "CAM";
  }
  let videoCodec = null;
  if (/\b(av1|av01)\b/i.test(fileStr)) {
    videoCodec = "AV1";
  } else if (/\b(x265|h265|h\.265|hevc)\b/i.test(fileStr)) {
    videoCodec = "HEVC (x265)";
  } else if (/\b(x264|h264|h\.264|avc)\b/i.test(fileStr)) {
    videoCodec = "H.264 (x264)";
  } else if (/\b(vp9)\b/i.test(fileStr)) {
    videoCodec = "VP9";
  } else if (/\b(xvid|divx)\b/i.test(fileStr)) {
    videoCodec = "XviD";
  }
  let bitDepth = null;
  if (/\b(10bit|10[- ]bit)\b/i.test(fileStr)) {
    bitDepth = "10bit";
  } else if (/\b(8bit|8[- ]bit)\b/i.test(fileStr)) {
    bitDepth = "8bit";
  }
  const hdrParts = [];
  if (/\b(dv|dovi|dolby[- ]vision)\b/i.test(fileStr)) {
    hdrParts.push("DV");
  }
  if (/\b(hdr10\+|hdr10plus\b)/i.test(fileStr)) {
    hdrParts.push("HDR10+");
  } else if (/\b(hdr10\b)/i.test(fileStr)) {
    hdrParts.push("HDR10");
  } else if (/\b(hdr\b)/i.test(fileStr)) {
    hdrParts.push("HDR");
  }
  if (/\b(hlg\b)/i.test(fileStr)) {
    hdrParts.push("HLG");
  }
  const hdr = hdrParts.length > 0 ? hdrParts.join(" ") : null;
  let bitDepthHdr = null;
  const bdhArray = [];
  if (bitDepth) bdhArray.push(bitDepth);
  if (hdr) bdhArray.push(hdr);
  if (bdhArray.length > 0) {
    bitDepthHdr = bdhArray.join(" ");
  }
  let audioCodec = null;
  const isAtmos = /\b(atmos)\b/i.test(fileStr);
  if (/\b(truehd|true[- ]hd)\b/i.test(fileStr)) {
    audioCodec = "TrueHD";
  } else if (/\b(dts[- ]?hd[- .]?ma|dtshd)\b/i.test(fileStr)) {
    audioCodec = "DTS-HD MA";
  } else if (/\b(dts[- :x]x)\b/i.test(fileStr)) {
    audioCodec = "DTS-X";
  } else if (/\b(dts)\b/i.test(fileStr)) {
    audioCodec = "DTS";
  } else if (/\b(ddp\b|dd\+|ddplus\b|eac3\b|e[- ]ac[- ]?3\b)/i.test(fileStr)) {
    audioCodec = "DDP";
  } else if (/\b(dd\b|ac3\b|ac[- ]3\b|dolby[- ]digital)\b/i.test(fileStr)) {
    audioCodec = "DD";
  } else if (/\b(flac)\b/i.test(fileStr)) {
    audioCodec = "FLAC";
  } else if (/\b(opus)\b/i.test(fileStr)) {
    audioCodec = "Opus";
  } else if (/\b(aac)\b/i.test(fileStr)) {
    audioCodec = "AAC";
  } else if (/\b(mp3)\b/i.test(fileStr)) {
    audioCodec = "MP3";
  }
  let channels = null;
  if (/\b(7\.1|7ch|8ch)\b/i.test(fileStr)) {
    channels = "7.1";
  } else if (/\b(5\.1|6ch)\b/i.test(fileStr)) {
    channels = "5.1";
  } else if (/\b(2\.0|2ch|stereo)\b/i.test(fileStr)) {
    channels = "2.0";
  }
  let audio = null;
  if (audioCodec) {
    const parts = [audioCodec];
    if (channels) parts.push(channels);
    if (isAtmos) parts.push("Atmos");
    audio = parts.join(" ");
  } else if (isAtmos) {
    audio = channels ? `Dolby Atmos ${channels}` : "Dolby Atmos";
  } else if (channels) {
    audio = channels;
  }
  const isDual = /\b(dual[- ]audio|dual)\b/i.test(searchStr);
  const isMulti = /\b(multi[- ]audio|multi)\b/i.test(searchStr);
  const detectedLangs = [];
  if (/\b(hindi|hin)\b/i.test(searchStr)) detectedLangs.push("Hindi");
  if (/\b(english|eng)\b/i.test(searchStr)) detectedLangs.push("English");
  if (/\b(bengali|bangla|ben|kolkata)\b/i.test(searchStr)) detectedLangs.push("Bengali");
  if (/\b(tamil|tam)\b/i.test(searchStr)) detectedLangs.push("Tamil");
  if (/\b(telugu|tel)\b/i.test(searchStr)) detectedLangs.push("Telugu");
  if (/\b(malayalam|mal)\b/i.test(searchStr)) detectedLangs.push("Malayalam");
  if (/\b(korean|kor)\b/i.test(searchStr)) detectedLangs.push("Korean");
  if (/\b(japanese|jap|jpn)\b/i.test(searchStr)) detectedLangs.push("Japanese");
  if (/\b(spanish|spa)\b/i.test(searchStr)) detectedLangs.push("Spanish");
  if (/\b(french|fre)\b/i.test(searchStr)) detectedLangs.push("French");
  let languages = null;
  if (isDual) {
    languages = detectedLangs.length > 0 ? `Dual Audio (${detectedLangs.join(", ")})` : "Dual Audio";
  } else if (isMulti) {
    languages = detectedLangs.length > 0 ? `Multi Audio (${detectedLangs.join(", ")})` : "Multi Audio";
  } else if (detectedLangs.length > 0) {
    languages = detectedLangs.join(", ");
  }
  const sizeBytes = parseSizeToBytes(sizeInput);
  let formattedSize = null;
  if (sizeBytes) {
    formattedSize = formatBytes(sizeBytes);
  } else if (typeof sizeInput === "string" && sizeInput.trim()) {
    formattedSize = sizeInput.trim();
  }
  return {
    resolution,
    source,
    videoCodec,
    bitDepth,
    hdr,
    bitDepthHdr,
    audio,
    audioCodec,
    channels,
    isAtmos,
    languages,
    filename: cleanFileName(rawFileName),
    sizeBytes,
    formattedSize
  };
}
function formatStreamTitle(meta, serverName = null) {
  const videoParts = [];
  let resSource = meta.resolution || "HD";
  if (meta.source) {
    resSource += ` ${meta.source}`;
  }
  videoParts.push(resSource);
  let codecStr = meta.videoCodec || "";
  if (meta.bitDepthHdr) {
    codecStr = codecStr ? `${codecStr} ${meta.bitDepthHdr}` : meta.bitDepthHdr;
  }
  if (codecStr) {
    videoParts.push(codecStr);
  }
  const prefix = serverName ? `[${serverName}] ` : "";
  const line1 = prefix + videoParts.join(" \u2022 ");
  const line2Parts = [];
  if (meta.audio) {
    line2Parts.push(`\u{1F50A} ${meta.audio}`);
  }
  if (meta.languages) {
    line2Parts.push(meta.languages);
  }
  if (meta.formattedSize) {
    line2Parts.push(`\u{1F4BE} ${meta.formattedSize}`);
  }
  const line2 = line2Parts.join(" \u2022 ");
  const line3 = meta.filename || "";
  const lines = [line1];
  if (line2) lines.push(line2);
  if (line3) lines.push(line3);
  return lines.join("\n");
}
function sortStreams(streams) {
  if (!Array.isArray(streams) || streams.length <= 1) return streams || [];
  const resRank = {
    "4K": 40,
    "1080p": 30,
    "720p": 20,
    "HD": 15,
    "480p": 10,
    "CAM": 1
  };
  const sourceRank = {
    "REMUX": 6,
    "BluRay": 5,
    "WEB-DL": 4,
    "WEBRip": 3,
    "HDRip": 2,
    "DVDRip": 1
  };
  return streams.slice().sort((a, b) => {
    const aRes = resRank[a.quality] || 0;
    const bRes = resRank[b.quality] || 0;
    if (bRes !== aRes) return bRes - aRes;
    const aMeta = a._meta;
    const bMeta = b._meta;
    const aSource = aMeta && sourceRank[aMeta.source] || 0;
    const bSource = bMeta && sourceRank[bMeta.source] || 0;
    if (bSource !== aSource) return bSource - aSource;
    const aSize = a.behaviorHints && a.behaviorHints.videoSize || 0;
    const bSize = b.behaviorHints && b.behaviorHints.videoSize || 0;
    if (bSize !== aSize) return bSize - aSize;
    return 0;
  });
}

// src/bdix-dhakaflix/cache.js
var BoundedCache = class {
  constructor(maxEntries = 50, ttlMs = 20 * 60 * 1e3) {
    this.maxEntries = maxEntries;
    this.ttlMs = ttlMs;
    this.map = /* @__PURE__ */ new Map();
  }
  get(key) {
    const entry = this.map.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiry) {
      this.map.delete(key);
      return null;
    }
    this.map.delete(key);
    this.map.set(key, entry);
    return entry.value;
  }
  set(key, value, ttlMs = this.ttlMs) {
    if (this.map.has(key)) {
      this.map.delete(key);
    } else if (this.map.size >= this.maxEntries) {
      const oldestKey = this.map.keys().next().value;
      if (oldestKey !== void 0) {
        this.map.delete(oldestKey);
      }
    }
    this.map.set(key, {
      value,
      expiry: Date.now() + ttlMs
    });
  }
  clear() {
    this.map.clear();
  }
  size() {
    return this.map.size;
  }
};
var memoryCache = new BoundedCache(50, 20 * 60 * 1e3);

// src/bdix-dhakaflix/indexClient.js
var GITHUB_OWNER = "sujon28113";
var GITHUB_REPO = "nuvio-bdix-plugin";
var GITHUB_BRANCH = "main";
var PRIMARY_INDEX_BASE = `https://raw.githubusercontent.com/${GITHUB_OWNER}/${GITHUB_REPO}/${GITHUB_BRANCH}/index`;
var CDN_INDEX_BASE = `https://cdn.jsdelivr.net/gh/${GITHUB_OWNER}/${GITHUB_REPO}@${GITHUB_BRANCH}/index`;
var DEFAULT_HOSTS = SERVERS.map((server) => server.mainUrl);
var SERVER_NAMES = new Map(SERVERS.map((server) => [server.mainUrl, server.name]));
var catalog = typeof define_BDIX_CATALOG_default === "undefined" ? null : define_BDIX_CATALOG_default;
var localTitles = {};
var shardCache = new BoundedCache(15, 30 * 60 * 1e3);
var INDEX_PRIMARY_MS = 1250;
var INDEX_BACKUP_MS = 850;
var cachedMeta = null;
var metaExpiry = 0;
function getShardKey(tmdbId) {
  const num = parseInt(tmdbId, 10);
  if (isNaN(num)) return "00";
  return String(Math.abs(num) % 100).padStart(2, "0");
}
function fetchIndexJson(url, timeoutMs, lookup) {
  return __async(this, null, function* () {
    try {
      return yield fetchData(url, { headers: { Accept: "application/json" } }, timeoutMs, "json", lookup);
    } catch (e) {
      return null;
    }
  });
}
function getIndexMeta(lookup) {
  return __async(this, null, function* () {
    if (catalog) return catalog;
    const now = Date.now();
    if (cachedMeta && now < metaExpiry) {
      return cachedMeta;
    }
    let meta = yield fetchIndexJson(`${PRIMARY_INDEX_BASE}/meta.json`, INDEX_PRIMARY_MS, lookup);
    if (!meta) {
      meta = yield fetchIndexJson(`${CDN_INDEX_BASE}/meta.json`, INDEX_BACKUP_MS, lookup);
    }
    if (meta && Array.isArray(meta.hosts)) {
      cachedMeta = meta;
      metaExpiry = now + 30 * 60 * 1e3;
      return meta;
    }
    return {
      version: 1,
      hosts: DEFAULT_HOSTS
    };
  });
}
function fetchShard(subDir, shardKey, lookup) {
  return __async(this, null, function* () {
    const cacheKey = `shard_${subDir}_${shardKey}`;
    const cached = shardCache.get(cacheKey);
    if (cached) {
      return cached;
    }
    const shardPath = `${subDir}/${shardKey}.json`;
    if (catalog) {
      const bundled = catalog.shards[shardPath];
      if (!bundled) return null;
      if (typeof bundled === "string") {
        const parsed = JSON.parse(bundled);
        shardCache.set(cacheKey, parsed);
        return parsed;
      }
    }
    let data = yield fetchIndexJson(`${PRIMARY_INDEX_BASE}/${shardPath}`, INDEX_PRIMARY_MS, lookup);
    if (!data) {
      data = yield fetchIndexJson(`${CDN_INDEX_BASE}/${shardPath}`, INDEX_BACKUP_MS, lookup);
    }
    if (data && typeof data === "object") {
      shardCache.set(cacheKey, data);
      return data;
    }
    return null;
  });
}
function lookupStaticIndex(tmdbId, mediaType = "movie", season = null, episode = null, lookup) {
  return __async(this, null, function* () {
    var _a;
    if (!tmdbId) return [];
    const type = mediaType === "tv" || mediaType === "series" ? "tv" : "movie";
    const shardKey = getShardKey(tmdbId);
    const subDir = type === "movie" ? "m" : "t";
    try {
      const id = String(tmdbId);
      const episodeKey = `${season}-${episode}`;
      const entriesFor = (titles) => {
        var _a2;
        return type === "movie" ? titles == null ? void 0 : titles[id] : (_a2 = titles == null ? void 0 : titles[id]) == null ? void 0 : _a2[episodeKey];
      };
      if (((_a = catalog == null ? void 0 : catalog.local) == null ? void 0 : _a[subDir]) && !localTitles[subDir]) {
        localTitles[subDir] = JSON.parse(catalog.local[subDir]);
      }
      let entries = entriesFor(localTitles[subDir]);
      let directories;
      if (!(entries == null ? void 0 : entries.length)) {
        const shard = yield fetchShard(subDir, shardKey, lookup);
        entries = entriesFor(shard);
        directories = shard == null ? void 0 : shard.directories;
      }
      if (!entries || !Array.isArray(entries) || entries.length === 0) {
        if (DEBUG) console.log(`[DhakaFlix Index] Miss: ${type} ${tmdbId} not found in shard ${shardKey}.`);
        return [];
      }
      const meta = yield getIndexMeta(lookup);
      const hosts = meta && meta.hosts || DEFAULT_HOSTS;
      const streams = [];
      const seen = /* @__PURE__ */ new Set();
      for (const entry of entries) {
        if (!Array.isArray(entry)) continue;
        const [hostIndex, path, quality, size] = entry;
        const relativePath = Array.isArray(path) && (directories == null ? void 0 : directories[path[0]]) ? directories[path[0]] + path[1] : path;
        const host = hosts[hostIndex];
        if (!host || typeof relativePath !== "string" || !relativePath.startsWith("/") || !isVideoFile(relativePath)) continue;
        const serverName = SERVER_NAMES.get(host) || "DhakaFlix";
        const directUrl = normalizeStreamUrl(host, relativePath);
        if (seen.has(directUrl)) continue;
        seen.add(directUrl);
        const meta2 = parseMediaMetadata(relativePath, size, quality);
        const streamObj = {
          name: "DhakaFlix \u26A1",
          provider: serverName,
          title: formatStreamTitle(meta2, serverName),
          url: directUrl,
          quality: meta2.resolution,
          headers: {
            "User-Agent": USER_AGENT,
            "Referer": `${host}/`
          },
          behaviorHints: {
            filename: meta2.filename
          },
          _meta: meta2
        };
        if (meta2.formattedSize) {
          streamObj.size = meta2.formattedSize;
        }
        if (meta2.sizeBytes) {
          streamObj.behaviorHints.videoSize = meta2.sizeBytes;
        }
        streams.push(streamObj);
      }
      if (DEBUG) {
        console.log(`[DhakaFlix Index] \u26A1 HIT! Discovered ${streams.length} stream(s) for ${type} ${tmdbId}.`);
      }
      return sortStreams(streams);
    } catch (err) {
      if (DEBUG) console.log(`[DhakaFlix Index] Lookup error: ${err.message}`);
      return [];
    }
  });
}

// src/bdix-dhakaflix/tmdb.js
var metadata = new BoundedCache(50, 24 * 60 * 60 * 1e3);
function getTmdbMetadata(tmdbId, mediaType, apiKey, lookup) {
  return __async(this, null, function* () {
    if (!tmdbId || !apiKey) {
      return null;
    }
    const type = mediaType === "tv" || mediaType === "series" ? "tv" : "movie";
    const cacheKey = `tmdb_${type}_${tmdbId}`;
    const cached = metadata.get(cacheKey);
    if (cached) {
      if (lookup) lookup.stats.tmdbCached = true;
      return cached;
    }
    const url = `https://api.themoviedb.org/3/${type}/${tmdbId}?api_key=${apiKey}`;
    try {
      const data = yield fetchData(url, { method: "GET" }, TMDB_TIMEOUT_MS, "json", lookup);
      if (!data) return null;
      const genreIds = Array.isArray(data.genres) ? data.genres.map((g) => g.id).filter(Boolean) : Array.isArray(data.genre_ids) ? data.genre_ids : [];
      let result = null;
      if (type === "tv") {
        const year = data.first_air_date ? data.first_air_date.split("-")[0] : "";
        result = {
          title: data.name || data.original_name || "",
          original_title: data.original_name || "",
          year,
          original_language: (data.original_language || "en").toLowerCase(),
          genre_ids: genreIds
        };
      } else {
        const year = data.release_date ? data.release_date.split("-")[0] : "";
        result = {
          title: data.title || data.original_title || "",
          original_title: data.original_title || "",
          year,
          original_language: (data.original_language || "en").toLowerCase(),
          genre_ids: genreIds
        };
      }
      if (result && result.title) {
        metadata.set(cacheKey, result);
      }
      return result;
    } catch (error) {
      console.error(`[DhakaFlix] Failed to resolve TMDB metadata: ${error.message}`);
      return null;
    }
  });
}

// src/bdix-dhakaflix/lookup.js
var LIVE_MS = 2800;
var DIRECTORY_MS = 1800;
var lastTimings = null;
function getLastTimings() {
  return lastTimings;
}
var Lookup = class {
  constructor() {
    this.started = Date.now();
    this.canSchedule = typeof setTimeout === "function" && typeof clearTimeout === "function";
    this.stopped = new Promise((resolve) => {
      this.resolveStop = resolve;
    });
    this.stats = {
      indexed: false,
      indexMs: 0,
      tmdbMs: 0,
      tmdbCached: false,
      probes: {},
      servers: {},
      parseMs: 0,
      totalMs: 0,
      earlyFinish: false,
      deadlineHit: false,
      extended: false
    };
  }
  startLive() {
    this.deadline = Date.now() + LIVE_MS;
    this.arm();
  }
  arm() {
    if (!this.canSchedule) return;
    if (this.timer !== void 0) clearTimeout(this.timer);
    this.timer = setTimeout(() => this.stop("deadline"), Math.max(0, this.deadline - Date.now()));
  }
  // Allow one extension for a matching show or season that needs another GET.
  extendForSeries() {
    if (this.stats.extended || this.closed()) return;
    this.stats.extended = true;
    this.deadline += DIRECTORY_MS;
    this.arm();
  }
  closed(startingRequest = false) {
    if (!this.done && (this.canSchedule || startingRequest) && Date.now() >= this.deadline) {
      this.stop("deadline");
    }
    return !!this.done;
  }
  stop(reason) {
    if (this.done) return;
    this.done = true;
    if (this.timer !== void 0) clearTimeout(this.timer);
    this.stats.deadlineHit = reason === "deadline";
    this.stats.earlyFinish = reason === "grace";
    this.resolveStop(null);
  }
  finish() {
    this.stop();
    this.stats.totalMs = Date.now() - this.started;
    lastTimings = JSON.parse(JSON.stringify(this.stats));
  }
};

// src/bdix-dhakaflix/routing.js
var FOREIGN_FOLDERS = {
  cn: "Chinese Language",
  zh: "Chinese Language",
  da: "Danish Language",
  de: "German Language",
  es: "Spanish Language",
  fa: "Iranian Movies",
  fr: "French Language",
  id: "Indonesian Language",
  it: "Italian Movie",
  ja: "Japanese Language",
  ko: "Korean Language",
  nl: "Dutch Language",
  no: "Norwegian Language",
  pl: "Polish Language",
  pt: "Brazilian Movie",
  ru: "Russian Language",
  sv: "Swedish Language",
  th: "Thai Language",
  tr: "Turkish Language",
  ur: "Pakistani Movie"
};
var SOUTH_INDIAN = ["ta", "te", "ml", "kn"];
function routeServers(mediaType, meta) {
  const lang = (meta.original_language || "").toLowerCase();
  const genres = Array.isArray(meta.genre_ids) ? meta.genre_ids : [];
  const isAnimation = genres.includes(16);
  const allMatchingType = SERVERS.filter((s) => s.mediaTypes.includes(mediaType));
  let primaryIds = [];
  let fallbackIds = [];
  if (mediaType === "movie") {
    if (isAnimation) {
      primaryIds = ["14", "7"];
      fallbackIds = ["9"];
    } else if (genres.includes(99)) {
      primaryIds = ["9", "14"];
      fallbackIds = ["7"];
    } else if (lang === "bn") {
      primaryIds = ["7", "14"];
    } else if (lang === "en" || lang === "hi" || SOUTH_INDIAN.includes(lang)) {
      primaryIds = ["14", "7"];
    } else if (Object.prototype.hasOwnProperty.call(FOREIGN_FOLDERS, lang)) {
      primaryIds = ["7", "14"];
      fallbackIds = ["9"];
    } else {
      primaryIds = ["14", "7"];
      fallbackIds = ["9"];
    }
  } else {
    if (lang === "ko") {
      primaryIds = ["14"];
      fallbackIds = ["12", "9"];
    } else if (isAnimation || lang === "ja") {
      primaryIds = ["9", "12"];
      fallbackIds = ["14"];
    } else {
      primaryIds = ["12"];
      fallbackIds = ["14", "9"];
    }
  }
  if (mediaType === "movie" && meta.year && !primaryIds.includes("9") && !fallbackIds.includes("9")) {
    fallbackIds.push("9");
  }
  const primary = primaryIds.map((id) => allMatchingType.find((s) => s.id === id)).filter(Boolean);
  const fallback = fallbackIds.map((id) => allMatchingType.find((s) => s.id === id)).filter(Boolean);
  return { primary, fallback };
}
function collectionPath(server, type, meta) {
  const lang = (meta.original_language || "").toLowerCase();
  const year = /^\d{4}$/.test(meta.year) ? meta.year : null;
  const root = "/" + server.serverName + "/";
  const genres = meta.genre_ids || [];
  if (type === "tv") {
    if (lang === "ko" && (server.id === "14" || server.id === "9")) {
      return root + "KOREAN TV & WEB Series/";
    }
    if (server.id === "9" && (lang === "ja" || genres.includes(16))) {
      return root + "Anime & Cartoon TV Series/";
    }
    if (server.id === "9" && genres.includes(99)) return root + "Documentary/";
    return root;
  }
  if (server.id === "14") {
    if (genres.includes(16)) return root + "Animation Movies (1080p)/";
    if (year && lang === "en") return root + "English Movies (1080p)/" + (year <= 1995 ? "(1995) 1080p & Before" : "(" + year + ") 1080p") + "/";
    if (year && lang === "hi") return root + "Hindi Movies/" + (year <= 1995 ? "(1995) & Before" : "(" + year + ")") + "/";
    if (year && SOUTH_INDIAN.includes(lang)) {
      return root + "SOUTH INDIAN MOVIES/South Movies/" + (year <= 2e3 ? "2000 & Before" : year) + "/";
    }
  }
  if (server.id === "7") {
    if (year && lang === "bn") {
      const bucket = year <= 1999 ? "(1999) & Before/" : "(" + year + ")/";
      return root + "Kolkata Bangla Movies/" + bucket;
    }
    if (year && lang === "en") return root + "English Movies/" + (year <= 1994 ? "(1960-1994)" : "(" + year + ")") + "/";
    if (Object.prototype.hasOwnProperty.call(FOREIGN_FOLDERS, lang)) {
      return root + "Foreign Language Movies/" + FOREIGN_FOLDERS[lang] + "/";
    }
  }
  if (server.id === "9" && genres.includes(99)) return root + "Documentary/";
  return root;
}
function alternateMovieCollection(server, meta) {
  if (server.id !== "14") return null;
  const root = "/" + server.serverName + "/";
  const genres = meta.genre_ids || [];
  if (genres.includes(16)) return root + "Animation Movies/";
  if (!/^\d{4}$/.test(meta.year) || !SOUTH_INDIAN.includes(meta.original_language)) return null;
  const year = meta.year <= 2009 ? "(2009) & Before" : "(" + meta.year + ")";
  return root + "SOUTH INDIAN MOVIES/Hindi Dubbed/" + year + "/";
}

// src/bdix-dhakaflix/circuitBreaker.js
var failures = /* @__PURE__ */ new Map();
var FIRST_RETRY_MS = 15e3;
var MAX_RETRY_MS = 12e4;
function isHostDead(hostUrl) {
  const state = failures.get(hostUrl);
  return !!state && Date.now() < state.retryAt;
}
function markHostDead(hostUrl) {
  if (!hostUrl || isHostDead(hostUrl)) return;
  const previous = failures.get(hostUrl);
  const delay = previous ? Math.min(previous.delay * 2, MAX_RETRY_MS) : FIRST_RETRY_MS;
  failures.set(hostUrl, { delay, retryAt: Date.now() + delay });
}
function markHostAlive(hostUrl) {
  failures.delete(hostUrl);
}
function needsProbe(hostUrl) {
  const state = failures.get(hostUrl);
  return !!state && !isHostDead(hostUrl) && Date.now() >= (state.nextProbe || 0);
}
function recordProbe(hostUrl, status) {
  const state = failures.get(hostUrl);
  if (!state || isHostDead(hostUrl)) return;
  if (status >= 200 && status < 400) {
    markHostAlive(hostUrl);
  } else {
    state.nextProbe = Date.now() + 6e4;
  }
}

// src/bdix-dhakaflix/h5ai.js
function getServerSearchHref(server, title) {
  if (server.id === "12" && title) {
    const firstChar = title.trim().charAt(0).toUpperCase();
    if (/[0-9]/.test(firstChar)) {
      return `/DHAKA-FLIX-12/TV-WEB-Series/TV Series \u2605  0  \u2014  9/`;
    }
    if (/[A-L]/.test(firstChar)) {
      return `/DHAKA-FLIX-12/TV-WEB-Series/TV Series \u2665  A  \u2014  L/`;
    }
    if (/[M-R]/.test(firstChar)) {
      return `/DHAKA-FLIX-12/TV-WEB-Series/TV Series \u2666  M  \u2014  R/`;
    }
    if (/[S-Z]/.test(firstChar)) {
      return `/DHAKA-FLIX-12/TV-WEB-Series/TV Series \u2666  S  \u2014  Z/`;
    }
    return `/DHAKA-FLIX-12/TV-WEB-Series/`;
  }
  return `/${server.serverName}/`;
}
function probeRecoveringHosts(type, lookup) {
  if (!lookup.canSchedule) return;
  for (const server of SERVERS) {
    if (!server.mediaTypes.includes(type) || !needsProbe(server.mainUrl)) continue;
    const started = Date.now();
    const url = server.mainUrl + "/" + server.serverName + "/";
    fetchData(url, { method: "HEAD" }, 1200, "status", lookup).catch(() => 0).then((status) => {
      if (lookup.closed()) return;
      recordProbe(server.mainUrl, status);
      lookup.stats.probes[server.id] = {
        ms: Date.now() - started,
        ok: status >= 200 && status < 400,
        status
      };
    });
  }
}
function executeSearchRequest(server, href, query, lookup, stats) {
  return __async(this, null, function* () {
    const searchUrl = `${server.mainUrl}/${server.serverName}/`;
    const bodyPayload = JSON.stringify({
      action: "get",
      search: {
        href,
        pattern: query,
        ignorecase: true
      }
    });
    try {
      const data = yield fetchData(
        searchUrl,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Referer": searchUrl,
            "User-Agent": USER_AGENT
          },
          body: bodyPayload
        },
        REQUEST_TIMEOUT_MS,
        "json",
        lookup
      );
      if (!data || !Array.isArray(data.search)) return null;
      markHostAlive(server.mainUrl);
      return data.search;
    } catch (error) {
      if (isTimeout(error)) stats.status = "timeout";
      else if (!lookup.closed()) markHostDead(server.mainUrl);
      return null;
    }
  });
}
function isTimeout(error) {
  return /timeout|timed out|aborted/i.test(error.message || String(error));
}
function searchServer(server, query, searchHref, lookup, stats) {
  return __async(this, null, function* () {
    if (!query || lookup.closed()) return [];
    const cacheKey = `search_${server.id}_${searchHref}_${query.toLowerCase().trim()}`;
    const cached = memoryCache.get(cacheKey);
    if (cached) {
      stats.cacheHits++;
      return cached;
    }
    if (isHostDead(server.mainUrl)) {
      stats.status = "cooldown";
      return [];
    }
    stats.requests++;
    const results = yield executeSearchRequest(server, searchHref, query, lookup, stats);
    if (lookup.closed()) return [];
    if (!results) {
      if (stats.status !== "timeout") stats.status = "error";
      return [];
    }
    if (results.length <= 500) {
      memoryCache.set(cacheKey, results, results.length ? 5 * 60 * 1e3 : 3e4);
    }
    return results;
  });
}
function fetchDirectoryEntries(server, folderHref, lookup) {
  return __async(this, null, function* () {
    if (!server || !folderHref || isHostDead(server.mainUrl)) return { folders: [], files: [] };
    const targetUrl = normalizeStreamUrl(server.mainUrl, folderHref);
    const cacheKey = "dir_" + targetUrl;
    const cached = memoryCache.get(cacheKey);
    if (cached) return cached;
    try {
      const html = yield fetchData(
        targetUrl,
        {
          method: "GET",
          headers: {
            "Referer": `${server.mainUrl}/`,
            "User-Agent": USER_AGENT
          }
        },
        REQUEST_TIMEOUT_MS,
        "text",
        lookup
      );
      if (html == null) {
        return { folders: [], files: [] };
      }
      const start = Date.now();
      const result = parseDirectoryHtml(html, folderHref);
      if (lookup) lookup.stats.parseMs += Date.now() - start;
      markHostAlive(server.mainUrl);
      const count = result.files.length + result.folders.length;
      if (count && count <= 500) memoryCache.set(cacheKey, result);
      return result;
    } catch (error) {
      if (!isTimeout(error) && (!lookup || !lookup.closed())) markHostDead(server.mainUrl);
      return { folders: [], files: [] };
    }
  });
}
function parseDirectoryHtml(html, baseHref) {
  const folders = [];
  const files = [];
  const trRegex = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
  let trMatch;
  let foundAnyTr = false;
  while ((trMatch = trRegex.exec(html)) !== null) {
    const trContent = trMatch[1];
    foundAnyTr = true;
    const isFolder = /alt=["']folder["']/i.test(trContent) || /class=["'][^"']*folder[^"']*["']/i.test(trContent);
    const aMatch = trContent.match(/<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/i);
    if (!aMatch) continue;
    const rawHref = aMatch[1];
    const rawText = aMatch[2].replace(/<[^>]+>/g, "").trim();
    if (rawText === ".." || rawText === "../" || rawText.toLowerCase() === "parent directory" || rawHref === "../" || rawHref.endsWith("/../") || rawHref === baseHref) {
      continue;
    }
    const resolvedHref = resolveRelativeHref(baseHref, rawHref);
    if (isFolder || resolvedHref.endsWith("/")) {
      folders.push({
        name: rawText || nameFromUrl(resolvedHref),
        href: resolvedHref
      });
    } else if (isVideoFile(resolvedHref)) {
      const sizeMatch = trContent.match(/<td[^>]*class=["'][^"']*fb-s[^"']*["'][^>]*>([\s\S]*?)<\/td>/i);
      const rawSize = sizeMatch ? sizeMatch[1].replace(/<[^>]+>/g, "").trim() : null;
      const sizeBytes = parseSizeToBytes(rawSize);
      const formattedSize = sizeBytes ? formatBytes(sizeBytes) : rawSize || null;
      files.push({
        name: rawText || nameFromUrl(resolvedHref),
        href: resolvedHref,
        size: formattedSize,
        sizeBytes
      });
    }
  }
  if (!foundAnyTr || folders.length === 0 && files.length === 0) {
    const aRegex = /<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
    let aMatch;
    while ((aMatch = aRegex.exec(html)) !== null) {
      const rawHref = aMatch[1];
      const rawText = aMatch[2].replace(/<[^>]+>/g, "").trim();
      if (rawText === ".." || rawText === "../" || rawText.toLowerCase() === "parent directory" || rawHref === "../" || rawHref.endsWith("/../")) {
        continue;
      }
      const resolvedHref = resolveRelativeHref(baseHref, rawHref);
      if (isVideoFile(resolvedHref)) {
        files.push({
          name: rawText || nameFromUrl(resolvedHref),
          href: resolvedHref
        });
      } else if (resolvedHref.endsWith("/") && !resolvedHref.includes("?C=") && !resolvedHref.includes("?N=")) {
        folders.push({
          name: rawText || nameFromUrl(resolvedHref),
          href: resolvedHref
        });
      }
    }
  }
  return { folders, files };
}
function resolveRelativeHref(baseHref, relHref) {
  if (relHref.startsWith("/")) return relHref;
  if (relHref.startsWith("http://") || relHref.startsWith("https://")) {
    const match = relHref.match(/^https?:\/\/[^\/]+(\/.*)$/);
    return match ? match[1] : relHref;
  }
  const cleanBase = baseHref.endsWith("/") ? baseHref : baseHref + "/";
  return cleanBase + relHref;
}
var KNOWN_MEDIA_TAGS = /* @__PURE__ */ new Set([
  "tv",
  "series",
  "show",
  "shows",
  "movie",
  "movies",
  "1080p",
  "720p",
  "2160p",
  "4k",
  "uhd",
  "fhd",
  "hd",
  "sd",
  "480p",
  "bluray",
  "bdrip",
  "brrip",
  "webrip",
  "web",
  "webdl",
  "dl",
  "hdtv",
  "dvdrip",
  "cam",
  "hdcam",
  "telesync",
  "tc",
  "hevc",
  "x264",
  "x265",
  "h264",
  "h265",
  "10bit",
  "hdr",
  "hdr10",
  "dts",
  "aac",
  "ac3",
  "ddp5",
  "atmos",
  "sub",
  "korean",
  "japanese",
  "esub",
  "dub",
  "dubbed",
  "dual",
  "audio",
  "multi",
  "hindi",
  "eng",
  "english",
  "bengali",
  "bangla",
  "tamil",
  "telugu",
  "pack",
  "complete",
  "repack",
  "proper",
  "extended",
  "remastered",
  "unrated",
  "directors",
  "cut",
  "season",
  "ep",
  "episode",
  "imax",
  "remux",
  "criterion",
  "mkv",
  "mp4",
  "avi",
  "m4v",
  "webm",
  "ts"
]);
var STOP_WORDS = /* @__PURE__ */ new Set(["the", "a", "an", "of", "and", "in", "to", "for", "with", "by", "part", "vol"]);
function titleTokens(name) {
  return name.toLowerCase().replace(/[\u00c0-\u024f]/g, (letter) => letter.normalize("NFD").replace(/[\u0300-\u036f]/g, "")).replace(/[^a-z0-9\u0400-\u052f\u0600-\u06ff\u0900-\u0dff\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/g, " ").split(/\s+/).filter(Boolean);
}
function isTitleMatch(candidateName, targetTitle, targetYear, mediaType = "movie") {
  if (!candidateName || !targetTitle) return false;
  if (mediaType === "movie" && (FULL_EPISODE.test(candidateName) || CROSS_EPISODE.test(candidateName))) return false;
  const cleanCand = candidateName.replace(/^\d{1,3}\.\s+/, "").replace(/\.(?:mkv|mp4|avi|m4v|webm|ts)$/i, "").replace(/\s+-[a-z0-9]+$/i, "");
  let candTokens = titleTokens(cleanCand);
  const targetTokens = titleTokens(targetTitle);
  if (!targetTokens.length) return false;
  const boundary = candTokens.findIndex((token, i) => i > 0 && /^(?:19\d{2}|20\d{2}|s\d+e\d+|\d+x\d+|2160p|1080p|720p|480p|4k|bluray|webdl|webrip)$/.test(token) && !targetTokens.includes(token));
  if (boundary > 0) candTokens = candTokens.slice(0, boundary);
  const sigTarget = targetTokens.filter((t) => !STOP_WORDS.has(t));
  const reqTarget = sigTarget.length > 0 ? sigTarget : targetTokens;
  for (const token of reqTarget) {
    if (!candTokens.includes(token)) {
      return false;
    }
  }
  if (mediaType === "movie" && targetYear) {
    const yearMatches = candidateName.match(/\b(19\d{2}|20\d{2})\b/g);
    if (yearMatches && yearMatches.length > 0) {
      const tgtYear = parseInt(targetYear, 10);
      const hasCloseYear = yearMatches.some((y) => Math.abs(parseInt(y, 10) - tgtYear) <= 1);
      if (!hasCloseYear) return false;
    }
  }
  let remaining = candTokens.slice();
  for (const t of targetTokens) {
    const idx = remaining.indexOf(t);
    if (idx !== -1) remaining.splice(idx, 1);
  }
  const foreignTokens = remaining.filter((t) => {
    if (STOP_WORDS.has(t)) return false;
    if (KNOWN_MEDIA_TAGS.has(t)) return false;
    if (/^(19\d{2}|20\d{2})$/.test(t)) return false;
    if (/^s\d+(e\d+)?$/i.test(t)) return false;
    if (/^e\d+$/i.test(t)) return false;
    if (/^\d+x\d+$/i.test(t)) return false;
    if (/^\d{1,2}$/.test(t) && (mediaType === "tv" || candTokens[0] === t)) return false;
    return true;
  });
  return foreignTokens.length === 0;
}
function scoreMatch(candidateName, targetTitle, targetYear) {
  let score = 0;
  const lowerName = candidateName.toLowerCase();
  const lowerTitle = targetTitle.toLowerCase();
  if (lowerName.includes(lowerTitle)) score += 50;
  if (targetYear && lowerName.includes(targetYear)) score += 30;
  if (lowerName.includes("2160p") || lowerName.includes("4k")) score += 15;
  else if (lowerName.includes("1080p")) score += 10;
  if (lowerName.includes("bluray")) score += 5;
  if (lowerName.includes("hevc") || lowerName.includes("x265")) score += 5;
  return score;
}
var SEASON = /(?:^|[^a-z0-9])(?:season|series|s)[.\s_-]*(\d{1,3})(?!\d|e\d)/i;
var NUMERIC_SEASON = /^\s*(\d{1,3})\s*$/;
var FULL_EPISODE = /s(?:eason)?[.\s_-]*(\d+)[.\s_-]*e(?:pisode|p)?[.\s_-]*(\d+)/i;
var CROSS_EPISODE = /(?:^|[^a-z0-9])(\d{1,2})x(\d{1,3})(?![a-z0-9])/i;
var EPISODE = /(?:^|[^a-z0-9])(?:episode|ep|e)[.\s_-]*(\d+)(?![a-z0-9])/i;
var NUMBER = /(?:^|[\s._\-\[])0*(\d{1,3})(?:[\s._\-\]]|$)/;
function hasSeasonNumber(name) {
  return SEASON.test(name) || NUMERIC_SEASON.test(name);
}
function matchesSeasonFolder(name, season) {
  if (!name) return false;
  const match = SEASON.exec(name) || NUMERIC_SEASON.exec(name);
  return !!match && Number(match[1]) === season;
}
function hasEpisodeNumber(name) {
  return FULL_EPISODE.test(name) || CROSS_EPISODE.test(name) || EPISODE.test(name) || NUMBER.test(name);
}
function matchesEpisodeFile(name, season, episode, inSeason = false) {
  if (!name) return false;
  const full = FULL_EPISODE.exec(name) || CROSS_EPISODE.exec(name);
  if (full) return Number(full[1]) === season && Number(full[2]) === episode;
  if (!inSeason) return false;
  const relative = EPISODE.exec(name) || NUMBER.exec(name);
  return !!relative && Number(relative[1]) === episode;
}

// src/bdix-dhakaflix/index.js
function getStreams(tmdbId, mediaType = "movie", season = null, episode = null) {
  return __async(this, null, function* () {
    const lookup = new Lookup();
    try {
      if (DEBUG) {
        console.log(
          `[DhakaFlix] Request: ${mediaType} TMDB:${tmdbId}${mediaType === "tv" ? ` S:${season} E:${episode}` : ""}`
        );
      }
      if (!tmdbId) {
        console.error("[DhakaFlix] Error: Missing tmdbId parameter");
        return [];
      }
      const type = mediaType === "tv" || mediaType === "series" ? "tv" : "movie";
      let targetSeason = null;
      let targetEpisode = null;
      if (type === "tv") {
        targetSeason = parseInt(season, 10);
        targetEpisode = parseInt(episode, 10);
        if (isNaN(targetSeason) || isNaN(targetEpisode)) {
          console.error(
            `[DhakaFlix] Invalid or missing season/episode for TV show (season=${season}, episode=${episode})`
          );
          return [];
        }
      }
      return yield resolveStreams(tmdbId, type, targetSeason, targetEpisode, lookup);
    } catch (error) {
      console.error(`[DhakaFlix] Unexpected error in getStreams: ${error.message}`);
      return [];
    } finally {
      lookup.finish();
    }
  });
}
var INDEX_HEAD_START_MS = 500;
function resolveStreams(tmdbId, type, season, episode, lookup) {
  return __async(this, null, function* () {
    const started = Date.now();
    const indexed = lookupStaticIndex(tmdbId, type, season, episode, lookup).then((streams2) => {
      lookup.stats.indexMs = Date.now() - started;
      return streams2;
    });
    let timer;
    let initial;
    try {
      initial = lookup.canSchedule ? yield Promise.race([
        indexed,
        new Promise((resolve) => {
          timer = setTimeout(resolve, INDEX_HEAD_START_MS);
        })
      ]) : yield indexed;
    } finally {
      if (timer !== void 0) clearTimeout(timer);
    }
    if (initial == null ? void 0 : initial.length) {
      lookup.stats.indexed = true;
      return initial;
    }
    const live = searchLive(tmdbId, type, season, episode, lookup).catch((error) => {
      if (DEBUG) console.log(`[DhakaFlix] Live search error: ${error.message}`);
      return [];
    });
    if (initial) return live;
    const winner = yield Promise.race([
      indexed.then((streams2) => ({ streams: streams2, indexed: true })),
      live.then((streams2) => ({ streams: streams2, indexed: false }))
    ]);
    if (winner.streams.length) {
      lookup.stats.indexed = winner.indexed;
      return winner.streams;
    }
    const streams = yield winner.indexed ? live : indexed;
    lookup.stats.indexed = !winner.indexed && streams.length > 0;
    return streams;
  });
}
function searchLive(tmdbId, type, targetSeason, targetEpisode, lookup) {
  return __async(this, null, function* () {
    const apiKey = TMDB_API_KEY && TMDB_API_KEY !== "YOUR_TMDB_API_KEY_HERE" ? TMDB_API_KEY : FALLBACK_TMDB_KEY;
    if (!apiKey) {
      console.error("[DhakaFlix] A TMDB v3 API key is required for live search.");
      return [];
    }
    lookup.startLive();
    probeRecoveringHosts(type, lookup);
    const start = Date.now();
    const meta = yield getTmdbMetadata(tmdbId, type, apiKey, lookup);
    lookup.stats.tmdbMs = Date.now() - start;
    if (lookup.closed()) return [];
    if (!meta || !meta.title) {
      console.error(`[DhakaFlix] Failed to resolve TMDB metadata for ${type} ${tmdbId}`);
      return [];
    }
    const searchQueries = generateSearchQueries(meta.title, meta.original_title, type === "movie" ? meta.year : null);
    if (!searchQueries.length) return [];
    const preferred = type === "tv" ? showHosts.get(String(tmdbId)) : null;
    const { primary, fallback } = routeServers(type, meta);
    for (const server of primary.slice()) {
      const probe = lookup.stats.probes[server.id];
      if (primary.length > 1 && probe && (!probe.status || probe.status >= 500)) {
        fallback.push(primary.splice(primary.indexOf(server), 1)[0]);
      }
    }
    if (preferred) {
      const group = primary.includes(preferred) ? primary : fallback;
      const index = group.indexOf(preferred);
      if (index >= 0) primary.unshift(group.splice(index, 1)[0]);
    }
    return searchGroup(
      primary,
      fallback,
      searchQueries,
      type,
      meta,
      targetSeason,
      targetEpisode,
      String(tmdbId),
      lookup
    );
  });
}
var EXTRA_RESULTS_MS = 250;
var BACKUP_DELAY_MS = 450;
var showHosts = new BoundedCache(24, 10 * 60 * 1e3);
function searchGroup(primary, fallback, queries, type, meta, season, episode, id, lookup) {
  return __async(this, null, function* () {
    const streams = /* @__PURE__ */ new Map();
    const { canSchedule } = lookup;
    let timer;
    let backupTimer;
    function collect(server, results) {
      if (lookup.closed() || !results.length) return;
      if (type === "tv" && !streams.size) showHosts.set(id, server);
      for (const stream of results) {
        if (stream.url && !streams.has(stream.url)) {
          streams.set(stream.url, stream);
          lookup.stats.servers[server.id].streams++;
        }
      }
      if (streams.size && canSchedule && timer === void 0) {
        timer = setTimeout(() => lookup.stop("grace"), EXTRA_RESULTS_MS);
      }
    }
    function search(server) {
      return __async(this, null, function* () {
        const start = Date.now();
        const root = server.id === "12" ? "/DHAKA-FLIX-12/TV-WEB-Series/" : "/" + server.serverName + "/";
        const path = server.id === "12" ? getServerSearchHref(server, meta.title) : collectionPath(server, type, meta);
        const stats = lookup.stats.servers[server.id] = {
          requests: 0,
          cacheHits: 0,
          items: 0,
          streams: 0,
          narrowedPaths: Number(path !== root),
          usedRootFallback: false,
          status: "pending"
        };
        const seen = /* @__PURE__ */ new Set();
        const emit = (results) => collect(server, results);
        function attempt(query, href) {
          return __async(this, null, function* () {
            const items = yield searchServer(server, query, href, lookup, stats);
            if (lookup.closed() || !items.length) return;
            const candidates = items.filter((item) => {
              if (!item || !item.href || seen.has(item.href)) return false;
              seen.add(item.href);
              return true;
            });
            stats.items += candidates.length;
            if (type === "movie") {
              yield processMovieItems(server, candidates, meta, emit, lookup);
            } else {
              yield processTvItems(server, candidates, meta, season, episode, emit, lookup);
            }
          });
        }
        try {
          yield attempt(queries[0], path);
          if (type === "movie" && !streams.size && !lookup.closed() && stats.status === "pending") {
            const alternate = alternateMovieCollection(server, meta);
            if (alternate) {
              stats.narrowedPaths++;
              yield attempt(queries[0], alternate);
            }
          }
          if (canSchedule && !streams.size && !lookup.closed() && type === "movie" && /^(19|20)\d{2}$/.test(meta.year) && path.includes(meta.year) && !/(?:Before|-\d{4}\))\/$/.test(path)) {
            if (stats.status === "pending" && Date.now() - start < BACKUP_DELAY_MS && lookup.deadline - Date.now() > 1e3) {
              stats.narrowedPaths += 2;
              yield Promise.all([-1, 1].map((offset) => attempt(queries[0], path.replace(meta.year, String(Number(meta.year) + offset)))));
            }
          }
          if (stats.status === "timeout") return;
          if (!streams.size && !lookup.closed() && path !== root) {
            stats.usedRootFallback = true;
            yield attempt(queries[0], root);
            if (stats.status === "timeout") return;
          }
          if (!streams.size && !lookup.closed()) {
            const alternatives = queries.slice(1);
            if (canSchedule) {
              yield Promise.all(alternatives.map((query) => attempt(query, root)));
            } else {
              for (const query of alternatives) {
                if (streams.size || lookup.closed()) break;
                yield attempt(query, root);
              }
            }
          }
        } catch (error) {
          stats.status = "error";
          if (DEBUG) console.log(`[DhakaFlix] ${server.name}: ${error.message}`);
        } finally {
          stats.ms = Date.now() - start;
          stats.cached = stats.requests === 0 && stats.cacheHits > 0;
          if (stats.streams) stats.status = "ok";
          else if (stats.status === "pending") stats.status = lookup.done ? "cancelled" : "empty";
        }
      });
    }
    function run(servers) {
      return __async(this, null, function* () {
        if (canSchedule) return Promise.all(servers.map(search));
        for (const server of servers) {
          if (streams.size || lookup.closed()) break;
          yield search(server);
        }
      });
    }
    try {
      const main = run(primary);
      if (fallback.length && canSchedule) {
        const delay = new Promise((resolve) => {
          backupTimer = setTimeout(resolve, BACKUP_DELAY_MS);
        });
        yield Promise.race([main, delay, lookup.stopped]);
      } else if (!canSchedule) {
        yield main;
      }
      const pending2 = [main];
      if (!streams.size && fallback.length && !lookup.closed()) pending2.push(run(fallback));
      yield Promise.all(pending2);
      return sortStreams(Array.from(streams.values()));
    } finally {
      if (timer !== void 0) clearTimeout(timer);
      if (backupTimer !== void 0) clearTimeout(backupTimer);
    }
  });
}
function visitFolders(folders, visit) {
  return Promise.all(folders.map((folder) => visit(folder).catch((error) => {
    if (DEBUG) console.log(`[DhakaFlix] Folder error: ${error.message}`);
  })));
}
function matchesTitle(name, meta, type) {
  const year = type === "movie" ? meta.year : null;
  return isTitleMatch(name, meta.title, year, type) || meta.original_title && meta.original_title !== meta.title && isTitleMatch(name, meta.original_title, year, type);
}
function isMovieExtra(name, meta) {
  const extra = /(?:^|[. _-])(?:sample|trailer|teaser)(?:[. _-]*\d{1,2})?$/i;
  const stem = name.replace(/\.[a-z0-9]{2,4}$/i, "");
  return extra.test(stem) && !extra.test(meta.title) && !extra.test(meta.original_title || "");
}
function processMovieItems(server, items, meta, collect, lookup) {
  return __async(this, null, function* () {
    const streams = [];
    const candidateFolders = [];
    for (const item of items) {
      if (!item || !item.href) continue;
      const rawName = nameFromUrl(item.href);
      if (isVideoFile(item.href)) {
        if (!isMovieExtra(rawName, meta) && matchesTitle(rawName, meta, "movie")) {
          addStreamResult(server, streams, rawName, item.href, item.size);
        }
        continue;
      }
      const isFolder = item.size == null || item.href.endsWith("/");
      if (isFolder && matchesTitle(rawName, meta, "movie")) {
        candidateFolders.push({
          href: item.href,
          name: rawName,
          score: scoreMatch(rawName, meta.title, meta.year)
        });
      }
    }
    if (streams.length) {
      collect(streams);
      return;
    }
    const topFolders = candidateFolders.sort((a, b) => b.score - a.score).slice(0, 3);
    yield visitFolders(topFolders, (folder) => __async(null, null, function* () {
      const { files } = yield fetchDirectoryEntries(server, folder.href, lookup);
      const matches = [];
      for (const file of files) {
        if (isVideoFile(file.href) && !isMovieExtra(file.name, meta)) {
          addStreamResult(server, matches, file.name, file.href, file.size);
        }
      }
      collect(matches);
    }));
  });
}
function parentPath(href) {
  const end = href.endsWith("/") ? href.length - 1 : href.length;
  return href.slice(0, href.lastIndexOf("/", end - 1) + 1);
}
function processTvItems(server, items, meta, targetSeason, targetEpisode, collect, lookup) {
  return __async(this, null, function* () {
    const streams = [];
    const matchingSeasonFolders = [];
    const candidateShowFolders = [];
    const matchesShow = (name) => matchesTitle(name, meta, "tv");
    let lastParent;
    let verifiedParent;
    let showParent;
    for (const item of items) {
      if (!item || !item.href) continue;
      const rawName = nameFromUrl(item.href);
      if (isVideoFile(item.href)) {
        const parent = parentPath(item.href);
        if (parent !== lastParent) {
          lastParent = parent;
          const folder = nameFromUrl(parent);
          const inSeason = matchesSeasonFolder(folder, targetSeason);
          showParent = matchesShow(folder) && (!hasSeasonNumber(folder) || inSeason);
          verifiedParent = inSeason && (showParent || matchesShow(nameFromUrl(parentPath(parent))));
        }
        if (!matchesEpisodeFile(rawName, targetSeason, targetEpisode, verifiedParent)) continue;
        if (verifiedParent || showParent || matchesShow(rawName)) {
          addStreamResult(server, streams, rawName, item.href, item.size);
        }
        continue;
      }
      if (streams.length || item.size != null && !item.href.endsWith("/")) continue;
      if (matchesSeasonFolder(rawName, targetSeason) && (matchesShow(rawName) || matchesShow(nameFromUrl(parentPath(item.href))))) {
        matchingSeasonFolders.push(item);
      } else if (!hasSeasonNumber(rawName) && matchesShow(rawName)) {
        candidateShowFolders.push({
          href: item.href,
          score: scoreMatch(rawName, meta.title, meta.year)
        });
      }
    }
    if (streams.length) {
      collect(streams);
      return;
    }
    const direct = matchingSeasonFolders.length > 0;
    const folders = direct ? matchingSeasonFolders : candidateShowFolders.sort((a, b) => b.score - a.score);
    if (folders.length) lookup.extendForSeries();
    yield visitFolders(folders.slice(0, 2), (folder) => __async(null, null, function* () {
      let listing = yield fetchDirectoryEntries(server, folder.href, lookup);
      if (lookup.closed()) return;
      let inSeason = direct;
      if (!direct && listing.folders.length) {
        let season = listing.folders.find((f) => matchesSeasonFolder(f.name, targetSeason));
        if (!season && !listing.folders.some((f) => hasSeasonNumber(f.name))) {
          season = listing.folders.slice().sort(
            (a, b) => a.name.localeCompare(b.name, void 0, { numeric: true })
          )[targetSeason - 1];
        }
        if (!season) return;
        listing = yield fetchDirectoryEntries(server, season.href, lookup);
        inSeason = true;
      }
      if (lookup.closed()) return;
      const matches = [];
      matchAndAddEpisode(server, matches, listing.files, targetSeason, targetEpisode, inSeason);
      collect(matches);
    }));
  });
}
function matchAndAddEpisode(server, streams, files, targetSeason, targetEpisode, isInSeasonFolder) {
  for (const file of files) {
    if (matchesEpisodeFile(file.name, targetSeason, targetEpisode, isInSeasonFolder)) {
      addStreamResult(server, streams, file.name, file.href, file.size);
    }
  }
  if (!streams.length && isInSeasonFolder && files.length >= targetEpisode && !files.some((file) => hasEpisodeNumber(file.name))) {
    const sortedFiles = files.slice().sort(
      (a, b) => a.name.localeCompare(b.name, void 0, { numeric: true })
    );
    const file = sortedFiles[targetEpisode - 1];
    if (file) {
      addStreamResult(server, streams, file.name, file.href, file.size);
    }
  }
}
function addStreamResult(server, streams, fileName, fileHref, sizeInput = null) {
  const meta = parseMediaMetadata(fileHref, sizeInput);
  const directUrl = normalizeStreamUrl(server.mainUrl, fileHref);
  const streamObj = {
    name: "DhakaFlix",
    provider: server.name,
    title: formatStreamTitle(meta, server.name),
    url: directUrl,
    quality: meta.resolution,
    headers: {
      "User-Agent": USER_AGENT,
      "Referer": `${server.mainUrl}/`
    },
    behaviorHints: {
      filename: meta.filename
    },
    _meta: meta
  };
  if (meta.formattedSize) {
    streamObj.size = meta.formattedSize;
  }
  if (meta.sizeBytes) {
    streamObj.behaviorHints.videoSize = meta.sizeBytes;
  }
  streams.push(streamObj);
}
module.exports = { getStreams, getLastTimings };
