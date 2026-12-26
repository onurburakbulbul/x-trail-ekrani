# X-Trail ekranı

iPhone için araç ana ekranı. Safari'de açıp "Ana Ekrana Ekle" ile kurulur.

- Hız GPS'ten, hava durumu [Open-Meteo](https://open-meteo.com/)'dan gelir. Hava için yaklaşık konum bu hizmete gönderilir.
- Bulunduğun şehir telefonda hesaplanır, manzarası ilk girişte iner ve saklanır.
- Yazılan adresler, telefon numaraları, yolculuk bilgisi ve park yeri yalnızca telefonda saklanır, bu depoda bulunmaz.

## Üç katlı ev

`ev/` klasörü ayrı bir uygulamadır: her katı brüt 130 m² olan üç katlı bir evin içinde yürünür. Kendi simgesiyle ana ekrana eklenir, internetsiz de açılır.

- Ölçüler ve odalar `ev/ev.js` dosyasının başındadır.
- 3B çizim: [three.js](https://threejs.org/) r128, MIT lisansı (`ev/lib/LICENSE`).
- Pencerelerdeki manzara aşağıdaki Aladağlar fotoğrafıdır.
- `ev/` içinde bir dosya değişince `ev/sw.js` başındaki sürüm de değişmelidir.

## Görsellerin kaynakları

Fotoğraflar kırpıldı ve düzenlendi, gece, gün batımı ve hava görünümleri sonradan üretildi. Düzenlenen görseller aynı lisanslarla paylaşılır.

- Araç: [Dinkun Chen](https://commons.wikimedia.org/wiki/File:NISSAN_X-TRAIL_(T32)_China_(10).jpg), CC BY-SA 4.0
- Aladağlar: [Zeynel Cebeci](https://commons.wikimedia.org/wiki/File:Aladaglar_2.JPG), CC BY-SA 3.0
- Antalya: [Tanya Dedyukhina](https://commons.wikimedia.org/wiki/File:Ant%C3%A1lia_Beach_-_panoramio_(13).jpg), CC BY 3.0
- İstanbul: [Ben Morlok](https://commons.wikimedia.org/wiki/File:Istanbul_Skyline.jpg), CC BY-SA 2.0
- Yazı tipi: Barlow, SIL Open Font License 1.1

### Şehir manzaraları (Flickr)

- İstanbul, Boğaz: [Harold Litwiler](https://www.flickr.com/photos/a_little_brighter/14398355357), CC BY 2.0
- İstanbul, Kız Kulesi: [David Jones](https://www.flickr.com/photos/davidcjones/5862391783), CC BY 2.0
- İstanbul, Galata: [Alberto D'Ottavi](https://www.flickr.com/photos/hexholden/3055907384), CC BY 2.0
- Ankara, Şehir: [NHD-INFO](https://www.flickr.com/photos/nhd-info/10715108073), CC BY 2.0
- Ankara, Ankara Kalesi: [Kristine Riskær](https://www.flickr.com/photos/23339804@N00/2833441139), CC BY 2.0
- Ankara, Anıtkabir: [Михал Орела](https://www.flickr.com/photos/mihalorel/4161072324), CC BY 2.0
- İzmir, Körfez: [Thomas Depenbusch](https://www.flickr.com/photos/depenbusch/9407083627), CC BY 2.0
- İzmir, Konak Meydanı: [Danwithnoname](https://www.flickr.com/photos/93459902@N07/10025919095), CC BY 2.0
- İzmir, Efes, Celsus Kütüphanesi: [LASZLO ILYES](https://www.flickr.com/photos/laszlo-photo/4717708628), CC BY 2.0
- Antalya, Kaleiçi limanı: [Alex Kulikov](https://www.flickr.com/photos/burntime/6992734677), CC BY 2.0
- Bursa, Uludağ: [Glimpses of the Past](https://www.flickr.com/photos/life_behind/3304019700), CC BY 2.0
- Bursa, Uludağ'dan Bursa: [Jean & Nathalie](https://www.flickr.com/photos/jries/20754462), CC BY 2.0
- Adana, Merkez Camii ve Seyhan: [metin.gul](https://www.flickr.com/photos/91652409@N00/3404273601), CC BY 2.0
- Konya, Mevlana Müzesi: [David Stanley](https://www.flickr.com/photos/davidstanleytravel/6526103361), CC BY 2.0
- Gaziantep, Eski şehir: [Brian Dell](https://www.flickr.com/photos/32226680@N07/5058641141), CC BY 2.0
- Sivas, Kongre Binası: [Turc Olive](https://www.flickr.com/photos/25921232@N02/3356728680), CC BY 2.0
- Sivas, Valilik ve meydan: [Jean & Nathalie](https://www.flickr.com/photos/jries/247648844), CC BY 2.0
- Sivas, Gökpınar Gölü: [Seyfi Şeren](https://www.flickr.com/photos/acizane/3023334328), CC BY 2.0
- Tokat, Tokat konakları: [Turc Olive](https://www.flickr.com/photos/25921232@N02/3236689033), CC BY 2.0
- Kayseri, Şehir merkezi: [Kamil Saim](https://www.flickr.com/photos/saimkamil/3642628557), CC BY 2.0
- Nevşehir, Balonlar: [Chris Nelson](https://www.flickr.com/photos/chrisnelsondotca/16624148216), CC BY 2.0
- Nevşehir, Zemi Vadisi ve Uçhisar: [Arian Zwegers](https://www.flickr.com/photos/azwegers/11893478395), CC BY 2.0
- Nevşehir, Kapadokya yolu: [Graeme Churchard](https://www.flickr.com/photos/graeme/12909157315), CC BY 2.0
- Denizli, Travertenler: [zolakoma](https://www.flickr.com/photos/zolakoma/6002658801), CC BY 2.0
- Denizli, Pamukkale kasabası: [Son of Groucho](https://www.flickr.com/photos/sonofgroucho/6015104750), CC BY 2.0
- Bodrum, Bodrum Kalesi: [Tevfik Günyüzlü](https://www.flickr.com/photos/81205964@N00/287519914), CC BY 2.0
- Fethiye, Ölüdeniz: [Fredi Bach](https://www.flickr.com/photos/26144976@N07/15406597950), CC BY 2.0
- Çanakkale, Şehitler Abidesi: [Maurice King](https://www.flickr.com/photos/mauriceking/14932722238), CC BY 2.0
- Çanakkale, Truva Atı: [Jorge Láscar](https://www.flickr.com/photos/jlascar/8709942456), CC BY 2.0
- Trabzon, Uzungöl: [aydogmus](https://www.flickr.com/photos/aydogmus/2731215128), CC BY 2.0
- Rize, Şehir ve Karadeniz: [DDohler](https://www.flickr.com/photos/ddohler/5772896818), CC BY 2.0
- Van, Akdamar: [Tan Yilmaz](https://www.flickr.com/photos/26034413@N04/2528765006), CC BY 2.0
- Mardin, Eski Mardin: [Senol Demir](https://www.flickr.com/photos/senoldemir/2239490950), CC BY 2.0
- Mardin, Mardin Ovası: [Senol Demir](https://www.flickr.com/photos/senoldemir/2239501198), CC BY 2.0
- Şanlıurfa, Balıklıgöl: [Игорь М](https://www.flickr.com/photos/44353614@N02/5795825129), CC BY 2.0
- Ağrı, Ağrı Dağı: [Jean & Nathalie](https://www.flickr.com/photos/jries/247570761), CC BY 2.0

Nissan ile bağlantılı değildir.
