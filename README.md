# RoadMap – BUP & JU Admission Care ওয়েবসাইট

এটি একটি স্ট্যাটিক ওয়েবসাইট (HTML + CSS + JavaScript)। কোনো ব্যাকএন্ড বা ডাটাবেস নেই।
সব লেখা, ছবির পথ ও লিংক বদলাতে হয় শুধু **`config.js`** ফাইলে।

## ফোল্ডার কাঠামো
```
roadmap-website/
  index.html   style.css   script.js   config.js   README.md
  assets/
    logo.png              (আপনার লোগো PNG, তাই এক্সটেনশন .png)
    courses/  course-01.jpg … course-04.jpg
    books/    book-01.jpg … book-07.jpg
```

## ১. GitHub-এ প্রজেক্ট আপলোড
1. github.com-এ লগইন করে **New repository** চাপুন। নাম দিন `roadmap-website`, **Create repository** চাপুন।
2. **uploading an existing file** লিংকে ক্লিক করুন।
3. `roadmap-website` ফোল্ডারের ভেতরের সব ফাইল ও `assets` ফোল্ডার টেনে এনে ছাড়ুন।
4. নিচে **Commit changes** চাপুন।

## ২. চারটি কোর্সের ছবি আপলোড
1. GitHub-এ `assets/courses` ফোল্ডারে যান।
2. **Add file → Upload files** চাপুন।
3. ছবির নাম অবশ্যই হতে হবে `course-01.jpg`, `course-02.jpg`, `course-03.jpg`, `course-04.jpg`।
4. **Commit changes** চাপুন। (কোর্সের থাম্বনেইল স্কোয়ার (1:1) হলে সবচেয়ে সুন্দর দেখাবে, যেমন 1080×1080।)

## ৩. সাতটি বইয়ের কভার আপলোড
`assets/books` ফোল্ডারে একইভাবে `book-01.jpg` থেকে `book-07.jpg` নামে আপলোড করুন। (যেকোনো সাইজের কভার দিলেই ফ্রেমে সুন্দরভাবে বসে যাবে, কভারের কোনো অংশ কাটা পড়বে না।)

## ৪. ছবি বদলানো
নতুন ছবির নাম **হুবহু আগের নামের মতো** রেখে একই ফোল্ডারে আপলোড করুন। GitHub পুরনোটি বদলে দেবে। ব্রাউজারে না বদলালে `Ctrl + Shift + R` চাপুন।
ছবি `.png` হলে `config.js`-এ পথটিও বদলান, যেমন `image: "assets/books/book-01.png"`।

## ৫. কোর্সের নাম ও বিবরণ
GitHub-এ `config.js` খুলে পেন্সিল (✏️ Edit) আইকন চাপুন। `courses` অংশে লিখুন:
```js
{ name: "BUP Complete Batch", description: "৩ মাসের পূর্ণাঙ্গ প্রস্তুতি।", image: "assets/courses/course-01.jpg", link: "https://wa.me/8801712345678" },
```
শুধু `" "` এর ভেতরের লেখা বদলান। কমা (,) ও ব্র্যাকেট মুছবেন না।

## ৬. বইয়ের নাম ও বিবরণ
`books` অংশে একইভাবে:
```js
{ name: "BUP Question Bank", description: "গত বছরের প্রশ্নসহ সমাধান।", image: "assets/books/book-01.jpg", link: "https://example.com/order-1" },
```

## ৭. WhatsApp লিংক বদলানো
প্রতিটি কোর্সের `link`-এ লিখুন `https://wa.me/৮৮০…` ফরম্যাটে (দেশের কোডসহ, `+` ও স্পেস ছাড়া):
```js
link: "https://wa.me/8801712345678"
```
আগে থেকে লেখা মেসেজ চাইলে: `https://wa.me/8801712345678?text=Hello`

## ৮. বই অর্ডারের লিংক
প্রতিটি বইয়ের `link`-এ ফর্ম, Facebook পেজ বা WhatsApp লিংক বসান:
```js
link: "https://forms.gle/yourFormLink"
```

## ৯. Facebook, ইমেইল ও ফোন
`config.js`-এর নিচের দিকে:
```js
facebook: "https://www.facebook.com/yourpage",
email: "roadmap@gmail.com",
phone: "+8801712345678",
```

## ১০. Vercel দিয়ে লাইভ করা ও আপডেট
1. vercel.com-এ **Continue with GitHub** দিয়ে লগইন করুন।
2. **Add New → Project** চাপুন, `roadmap-website` রিপোজিটরির পাশে **Import** চাপুন।
3. কিছু বদলাবেন না, **Deploy** চাপুন। ১ মিনিটের মধ্যে লাইভ লিংক পাবেন।
4. **আপডেট:** GitHub-এ যেকোনো ফাইল বা ছবি বদলে **Commit changes** চাপলেই Vercel নিজে থেকে ১–২ মিনিটে সাইট আপডেট করে দেবে।

## সমস্যা হলে
- ছবি না এলে: নাম, বড়/ছোট হাতের অক্ষর ও এক্সটেনশন (`.jpg`) `config.js`-এর সাথে মেলান।
- পুরো সাইট ফাঁকা হলে: `config.js`-এ কোনো `"` বা `,` মুছে গেছে কিনা দেখুন।
