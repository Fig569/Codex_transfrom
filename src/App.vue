<script setup lang="ts">
type Product = {
  name: string;
  origin: string;
  price: string;
  unit: string;
  tag: string;
  image: string;
};

const categories = ["时令鲜果", "有机蔬菜", "粮油干货", "蛋奶肉禽", "产地礼盒"];

const products: Product[] = [
  {
    name: "云南高原蓝莓",
    origin: "云南 · 蒙自",
    price: "¥39.9",
    unit: "300g/盒",
    tag: "今日采摘",
    image:
      "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "山东寿光番茄",
    origin: "山东 · 寿光",
    price: "¥18.8",
    unit: "1.5kg",
    tag: "沙瓤多汁",
    image:
      "https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "东北五常稻花香米",
    origin: "黑龙江 · 五常",
    price: "¥69",
    unit: "5kg/袋",
    tag: "产地直发",
    image:
      "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "四川安岳柠檬",
    origin: "四川 · 安岳",
    price: "¥24.9",
    unit: "2.5kg",
    tag: "清香耐储",
    image:
      "https://images.unsplash.com/photo-1587496679742-bad502958fbf?auto=format&fit=crop&w=900&q=80",
  },
];

const farmStats = [
  ["24小时", "产地入仓"],
  ["96%", "订单次日达"],
  ["128个", "合作农场"],
  ["0添加", "严选承诺"],
];

const traceItems = ["基地检测", "冷链分拣", "售后无忧"];
</script>

<template>
  <main class="min-h-screen bg-[#fbfaf4] text-[#1f2d20]">
    <header class="sticky top-0 z-50 border-b border-black/5 bg-[#fbfaf4]/95 backdrop-blur">
      <div class="mx-auto flex max-w-7xl items-center gap-4 px-5 py-4">
        <a class="flex items-center gap-3" href="#" aria-label="鲜田集首页">
          <span class="grid size-10 place-items-center rounded-full bg-[#1f6b3a] text-lg font-black text-white">
            田
          </span>
          <span>
            <strong class="block text-lg leading-tight">鲜田集</strong>
            <span class="hidden text-xs text-[#6b7564] sm:block">
              农产品产地直供
            </span>
          </span>
        </a>

        <nav class="hidden flex-1 justify-center gap-7 text-sm font-medium text-[#40513c] md:flex">
          <a
            v-for="item in categories"
            :key="item"
            href="#products"
            class="transition hover:text-[#1f6b3a]"
          >
            {{ item }}
          </a>
        </nav>

        <div class="ml-auto hidden min-w-72 items-center rounded-full border border-[#dbe2ce] bg-white px-4 py-2 shadow-sm lg:flex">
          <span class="text-[#839070]">搜索</span>
          <input
            aria-label="搜索农产品"
            class="ml-3 w-full bg-transparent text-sm outline-none placeholder:text-[#9aa58b]"
            placeholder="蓝莓、番茄、五常大米"
          />
        </div>

        <button class="rounded-full bg-[#1f6b3a] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#18562f]">
          购物车
        </button>
      </div>
    </header>

    <section class="relative isolate min-h-[76vh] overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=2200&q=85"
        alt="新鲜蔬菜和水果铺满农产品市集"
        class="absolute inset-0 -z-20 size-full object-cover"
      />
      <div class="absolute inset-0 -z-10 bg-gradient-to-r from-[#10180f]/86 via-[#10180f]/58 to-[#10180f]/10" />

      <div class="mx-auto grid min-h-[76vh] max-w-7xl content-center px-5 py-20">
        <div class="max-w-2xl text-white">
          <p class="mb-5 inline-flex rounded-full border border-white/30 bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">
            产地直采 · 冷链配送 · 坏果包赔
          </p>
          <h1 class="text-5xl font-black leading-[1.04] tracking-normal sm:text-6xl lg:text-7xl">
            当季好农货，今天下单明天上桌
          </h1>
          <p class="mt-6 max-w-xl text-lg leading-8 text-white/86">
            从合作农场到城市餐桌，鲜田集为家庭、餐厅和企业严选水果、蔬菜、粮油与礼盒，让每一单都看得见产地。
          </p>
          <div class="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#products"
              class="inline-flex items-center justify-center rounded-full bg-[#ffd166] px-7 py-3.5 text-base font-bold text-[#243018] transition hover:bg-[#ffe08c]"
            >
              立即选购
            </a>
            <a
              href="#trace"
              class="inline-flex items-center justify-center rounded-full border border-white/35 bg-white/12 px-7 py-3.5 text-base font-bold text-white backdrop-blur transition hover:bg-white/20"
            >
              查看溯源
            </a>
          </div>
        </div>
      </div>
    </section>

    <section class="border-y border-[#e2e6d7] bg-white">
      <div class="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-[#e2e6d7] md:grid-cols-4">
        <div
          v-for="[value, label] in farmStats"
          :key="label"
          class="bg-white px-5 py-7 text-center"
        >
          <strong class="block text-3xl font-black text-[#1f6b3a]">
            {{ value }}
          </strong>
          <span class="mt-1 block text-sm text-[#66715d]">{{ label }}</span>
        </div>
      </div>
    </section>

    <section id="products" class="mx-auto max-w-7xl px-5 py-16">
      <div class="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p class="text-sm font-bold text-[#cf7a18]">今日鲜选</p>
          <h2 class="mt-2 text-3xl font-black text-[#1f2d20] sm:text-4xl">
            爆款农产品
          </h2>
        </div>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="item in categories.slice(0, 4)"
            :key="item"
            class="rounded-full border border-[#d5dcc8] bg-white px-4 py-2 text-sm font-semibold text-[#44503d] transition hover:border-[#1f6b3a] hover:text-[#1f6b3a]"
          >
            {{ item }}
          </button>
        </div>
      </div>

      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <article
          v-for="product in products"
          :key="product.name"
          class="group overflow-hidden rounded-lg border border-[#e1e6d8] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
        >
          <div class="relative aspect-[4/3] overflow-hidden bg-[#eef1e6]">
            <img
              :src="product.image"
              :alt="product.name"
              class="size-full object-cover transition duration-500 group-hover:scale-105"
            />
            <span class="absolute left-3 top-3 rounded-full bg-[#ffd166] px-3 py-1 text-xs font-black text-[#293017]">
              {{ product.tag }}
            </span>
          </div>
          <div class="p-4">
            <p class="text-sm text-[#768167]">{{ product.origin }}</p>
            <h3 class="mt-1 text-lg font-black text-[#1f2d20]">
              {{ product.name }}
            </h3>
            <div class="mt-4 flex items-end justify-between">
              <div>
                <strong class="text-2xl font-black text-[#c7521d]">
                  {{ product.price }}
                </strong>
                <span class="ml-1 text-sm text-[#7a856d]">
                  {{ product.unit }}
                </span>
              </div>
              <button
                class="grid size-10 place-items-center rounded-full bg-[#1f6b3a] text-xl font-black text-white transition hover:bg-[#18562f]"
                :aria-label="`加入购物车：${product.name}`"
              >
                +
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>

    <section id="trace" class="bg-[#18351f] text-white">
      <div class="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <p class="text-sm font-bold text-[#ffd166]">农场到餐桌</p>
          <h2 class="mt-2 text-3xl font-black sm:text-4xl">
            每一份鲜，都有清楚来路
          </h2>
          <p class="mt-5 text-base leading-8 text-white/78">
            合作基地统一分级、检测、打包，订单页展示产地、采摘批次和配送温区。家庭囤货、餐厅补货、节日礼盒，都能按需组合。
          </p>
          <div class="mt-7 grid gap-3 sm:grid-cols-3">
            <div
              v-for="item in traceItems"
              :key="item"
              class="rounded-lg border border-white/14 bg-white/8 p-4"
            >
              <strong class="block text-lg">{{ item }}</strong>
              <span class="mt-2 block text-sm text-white/68">
                全程透明可查
              </span>
            </div>
          </div>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          <img
            src="https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&w=1000&q=80"
            alt="农场采收的新鲜蔬菜"
            class="h-80 w-full rounded-lg object-cover shadow-2xl"
          />
          <div class="grid gap-4">
            <img
              src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=900&q=80"
              alt="日落下的农田"
              class="h-36 w-full rounded-lg object-cover"
            />
            <div class="rounded-lg bg-[#ffd166] p-6 text-[#263017]">
              <strong class="block text-2xl font-black">周末农场箱</strong>
              <p class="mt-3 text-sm leading-6">
                6种蔬果自由搭配，适合3口之家一周鲜食。
              </p>
              <button class="mt-5 rounded-full bg-[#1f2d20] px-5 py-2.5 text-sm font-bold text-white">
                订阅本周
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <footer class="bg-[#fbfaf4] px-5 py-10">
      <div class="mx-auto flex max-w-7xl flex-col gap-4 border-t border-[#dfe5d4] pt-8 text-sm text-[#69735e] md:flex-row md:items-center md:justify-between">
        <p>鲜田集 · 让产地好物更快抵达餐桌</p>
        <div class="flex gap-5">
          <a href="#">配送说明</a>
          <a href="#">企业采购</a>
          <a href="#">售后保障</a>
        </div>
      </div>
    </footer>
  </main>
</template>
