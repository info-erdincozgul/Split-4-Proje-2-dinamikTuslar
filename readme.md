# Kıbrıs Gezisi Tanıtım Sitesi (Dinamik Etkileşimler)
## Proje Hakkında
Bu proje, bir Kıbrıs gezisi tanıtım sitesi için JavaScript kullanarak çeşitli dinamik özellikler ekleyen basit bir web uygulamasıdır. Projenin ana amacı, temel DOM manipülasyonu ve event handling (olay yönetimi) becerilerini kullanarak kullanıcı etkileşimlerine tepki veren bir sayfa oluşturmaktır.

Proje, HTML (yapı), CSS (stil) ve JavaScript (etkileşim) arasındaki ilişkiyi pratik bir şekilde gösterir ve aşağıdaki dört ana özellikle sayfayı daha interaktif hale getirir:
* Görsel Efektler: Fare imleci görsellerin üzerine geldiğinde gri tonlama efekti ekler.
* Sayfa Teması: Klavye tuşları ile sayfanın temasını anında değiştirme imkanı sunar.
* Form Doğrulama: Bir form alanına girilen metnin uzunluğuna göre bir butonu aktif veya pasif hale getirir.
* Form Gönderimi: Form gönderimini yakalayarak kullanıcıya anlık geri bildirim verir ve formu sıfırlar.
## Proje Yapısı
Proje aşağıdaki dosyalardan oluşmaktadır:
* index.html: Sayfanın ana iskeletini ve içeriğini oluşturan HTML dosyası.
* index.css: Sayfanın genel stilini ve farklı temalar için gerekli olan CSS kurallarını içerir.
* index.js: Sayfadaki tüm dinamik etkileşimleri ve olay yönetimi kodlarını barındıran JavaScript dosyası.
## Nasıl Çalıştırılır?
Bu projeyi çalıştırmak için Visual Studio Code (VS Code) ve Live Server uzantısını kullanmanız en pratik yöntemdir.
1. VS Code'u açın ve Live Server uzantısının yüklü olduğundan emin olun.
2. Proje klasörünü VS Code'da açın.
3. index.html dosyasına sağ tıklayıp "Open with Live Server" seçeneğini seçin.
Bu adımların ardından tarayıcınız otomatik olarak açılacak ve projenin canlı halini görebileceksiniz. Sayfada aşağıdaki etkileşimleri test edebilirsiniz:
* Fare imleci ile: Görsellerin üzerine gelip çıktığınızda gri tonlama efektini gözlemleyin.
* Klavye ile: Sayfaya tıklayıp 1, 2 veya 3 tuşlarına basarak sayfa temasını değiştirin. Esc tuşuna basarak temayı sıfırlayın.
* Form ile: İletişim formundaki metin kutusuna bir şeyler yazın ve 5 karakterden uzun olduğunda kaydet butonunun aktif hale geldiğini görün.
* Form gönderimi: Kaydet butonuna basarak formun gönderildiğini ve sonucun ekranda belirdiğini izleyin.
## Kazanımlar
Bu proje, aşağıdaki temel JavaScript ve web geliştirme konularında pratik yapmanızı sağlar:
* Event Handling (Olay Yönetimi): mouseenter, mouseleave, keydown, input ve submit gibi olayları dinleme ve bu olaylara tepki verme.
* DOM Manipülasyonu: HTML elementlerine erişme, class ekleme/çıkarma (classList), öznitelikleri (disabled, value) değiştirme ve metin içeriğini (textContent) güncelleme.
* Koşullu Mantık: Kullanıcı eylemlerine (örneğin, girilen metnin uzunluğuna) göre farklı işlemler yapma.
* event.preventDefault(): Form gibi doğal davranışları olan elementlerin varsayılan eylemlerini engelleme.