# 音标手打任务单 —— wordify 英语词库（batch-23 … batch-38）

> ## 📁 工作目录：当前项目根目录
>
> - 本文件：`英语音标/TASK.md`（**只读，别改**）
> - **你的产出全部写进：`英语音标/icoming/`** —— 这是唯一允许写的位置（见 §3.2）

> **这份文档是自包含的。** 你只需要它，不需要任何其他文件、任何其他上下文。
> 你**可以联网查词典**（§1.3），但查到的音标**不能直接抄** —— 必须按 §2 重写成 house style。
> 严格按 §3 的格式交付；我会用你的产出继续后续处理。

> ## 🔴 动手前必读：**§0 工作方式与质量保证**
>
> 这份工单里有 **4,651 个词**。**不要试图一次做完。**
>
> **一次只做一批（300 词），做完停下，等我说「继续」。**
>
> §0 规定了每批的标准动作、每批的开头校准、跨批判定表、质量底线和返工红线。
> **跳过 §0 就会掉质量**，而返工比按批做更费时间。

---

## 0. 工作方式与质量保证（**先读这一节，它比规则本身更重要**）

§2 的规则你可能都会遵守，但 **4,651 个词一次性输出，质量一定会塌** —— 后半段会开始套模板、偷懒、重复用前面的判断。
**所以下面这套执行协议必须照做。**

### 0.1 铁律：一次只做一批

- **一个回复里只输出一个批次（300 词 / batch-38 是 151 词）。**
- 做完这批就**停下来**，等我（用户）说「继续」再开下一批。
- **不要**在一个回复里输出多批。哪怕你觉得后面几批很简单。
- **不要**为了「一次做完」而加速。前面的批次是后面的基准。

> 为什么要这样：这份工单要跟已完成的 **6,802 个词**无缝衔接。跨批一致性靠的是「每批都重新校准一次」，不是靠一口气冲完。

> **兜底**：如果你的环境**不支持多轮对话、必须一次交完**，那就**只交 batch-23**（300 词），
> 在汇报里写明「后续批次需要继续对话」。这比交 4,651 个半成品强一百倍 —— 我会告诉你还差哪些，你从那儿接着做。

### 0.2 每批的标准动作（6 步，别跳）

```
① 取词     从 §4 里找到 '**batch-23**' 标题，到下一个 '**batch-**' 标题之前，
           就是这一批的 300 个词。只取这一段。
② 校准     重读 §2 的 R2 / R3 / R5 / R6 和 §3.4 的 18 行样例（30 秒的事）。
           问自己：英音元音用 e 还是 ə？美音对应位用 ɛ 吗？
           r 在辅音前要删掉吗？每个涉及 R6 音类的词，其美音是否查证过？
③ 逐词写   一个词一个词地想，**先想英音，再想美音**，再写下来。
           严禁"这个前缀我刚写过，直接复制" —— 每词单独判断。
④ 换算     写完英音后，逐个检查美音是不是该从 e→ɛ、r→ɚ。
           每个涉及 R6 的词都核对英美词典；不能只凭词表是否列出该词来决定元音。
⑤ 自查     过 §5 的 16 条（对这一批）。
⑥ 输出     只输出这一批，按 §3.1 的格式，末尾带上 §6 的汇报信息。
```

### 0.3 每批开头做一次「风格回读」

写新一批之前，**先回头看一眼你上一批最后写的 10 行**，确认它们还跟 §3.4 的样例一致。

如果发现上一批有偏差（比如英音该写 `e` 你写了 `ɔ`，或者美音漏了 `ɛ`），**立刻把上一批改正，并在汇报里说明** —— 不要带着偏差往下滚。

### 0.3.1 随机抽检（每批必做，这是质量的主要保障）

写完这一批后，**随机挑 5 个词**（随便挑，别挑最熟的），把它们的英音、美音**当场重新推导一遍**：

```
英音：这个词怎么读？重音在哪？（先写英音）
美音：按 R2，e 还是 ə？对应位该是 ɛ 吗？
      按 R3，r 该合并成 ɚ 还是保留裸 r？
      按 R6，ɒ 该变 ɑː 还是 ɔː？这个词属于 BATH 类吗？
对照：我写的是不是就是它？不一样就改，或者降级成 TODO。
```

**这 5 个词写进汇报里，我会随机抽你的。** 推导不出来 → 就是没想清楚 → 降级成 TODO。

> 这一步花不了几分钟，但能拦掉大部分「写顺了没在想」的错误。

### 0.4 维护一张「你自己的判定表」

在同一场对话里，你会遇到同一类问题反复出现。**第一次遇到时就在心里/笔记里定下来，后面全部照用**，不要每次重新纠结。

至少要固定下来的几类：

| 类别 | 你需要定的事 |
|---|---|
| ɒ→ɔː vs ɑː | 每个词都核对 UK / US 词典；§2.6 记录已确认项，未列入不等于默认 `ɑː` |
| BATH 类 | 用词典确认哪些词属于 BATH（英 `ɑː` → 美 `æ`），以及它们的派生词 |
| 儿化 r | 哪些词的 r 被前面的元音吸收（英音不写 r）、哪些不吸收 |
| 词性异读 | 哪些词有两种读音（只记录，不要写进 TSV） |

> 例：`log` = `/lɒg/` | `/lɔːg/`，但不能只因拼写相似就把 `log` 的读音套给 `logic`。
> `logic` 要独立核对词典；确认其常见美音为 `/ˈlɑːdʒɪk/` 后，再把这个已核实结论记录在 §2.6。

### 0.5 质量底线（宁可交 TODO，不要交垃圾）

以下任何一条出现，就是**不合格**，必须返工：

- ❌ 同一个前缀的词音标完全一样（`-tion` `-ment` `-able` `-ive` `-ous` `-ate` 各有变化）
- ❌ 连续 3 个以上词的音标「长得一模一样」而你说不清为什么
- ❌ 美音里出现英音的元音（英 `e` 没转 `ɛ`、英 `ɪə` 没转 `ɪɚ`、英 `ɒ` 没转 `ɑː`/`ɔː`）
- ❌ 英音里出现 `ɚ` `ɝ`
- ❌ 仅因某个词未列入 R6 的 `/ɔː/`、BATH/TRAP 或其他词汇例外表，就未经词典核对而套用默认元音
- ❌ 音标里出现 `ɡ`、音节点 `.`、`ː` 写成 `:`、方括号
- ❌ 你**说不出**这个词为什么这么读（说不清就是没想清楚 → 去查，或写 TODO）
- ❌ 某个词你只是「觉得应该这么读」但完全没把握 → **写 TODO**

> **一句话：宁可交 200 个确定的 + 100 个 TODO，也不要交 300 个看起来对但没想过的。**
> TODO 我来裁定；错误的音标会污染整个词库，而且我事后很难分辨哪个是错的。

### 0.6 跟我的对话协议

| 我说 | 你做 |
|---|---|
| 「开始 batch-23」 | 做 §0.2 的 6 步，只输出 batch-23 |
| 「继续」 | 做**下一批**（23 → 24 → 25 …→ 38），只输出这一批 |
| 「继续 batch-30」 | 直接跳到 batch-30 |
| 「重做 batch-26，上一版 xxx 词不对」 | 整批重做 |
| 「只交 batch-25 到 batch-28」 | 只做这四批，一批一批交 |

**你每交完一批就停住。** 不要自作主张连着做下一批。

### 0.7 如果你做不完

如果你的上下文或输出长度快到上限了：

1. **优先保证当前这一批完整**（宁可少做几批，不要交半批）
2. 在汇报里明确写：**已完成 batch-23 ~ batch-26，batch-27 及以后未做**
3. 不要用「差不多得了」的方式把剩下的词凑出来 —— 没做的就如实说没做

**我会在收到你的产出后告诉你还差哪些批次**，然后我们继续。

---

## 1. 任务

### 1.1 做什么

给 wordify 英语词库（11,453 词）的**剩余 4,651 个词**，逐词写出**英式（英国 RP）+ 美式（美国 GA）国际音标（IPA）**。

这是给中国英语学习者用的词库，前 6,802 个词已经用同一套规范写完了。**你的产出要跟已完成的 6,802 词无缝衔接**，所以格式和风格必须完全一致。

### 1.2 交付物

**只有一个东西**：TSV 文本块（§3）。

| | |
|---|---|
| 要处理 | batch-23 … batch-38，共 **4,651 词**（§4 有完整词表） |
| 词数 | 每批 300 词；**batch-38 只有 151 词** |
| 每词输出 | 英音 1 个 + 美音 1 个 |
| 总量 | **4,651 行 TSV**（分批交付时合计仍是 4,651 行） |
| **交付节奏** | **一次一批**（§0.1），做完一批停下等我确认 |

> 你可能会想「一口气做完不是更快吗」。**不快，是更慢** —— 后面几批会明显掉质量，
> 而返工的时间比按批走的时间长得多。**质量优先于速度**，这是这份工单的第一原则。

### 1.3 可以查资料 —— 但必须换写成 house style

**允许**：查剑桥词典（Cambridge Dictionary）、牛津学习者词典（Oxford Learner's Dictionaries）、Merriam-Webster、Wiktionary 等。

**但是**：

1. **查到的音标不能直接粘。** 必须按 §2 的规则重写。举例说明差异有多大：

   | 剑桥/牛津写法 | house style 必须写成 |
   |---|---|
   | accept /əkˈsept/ \| /əkˈsept/ | `/əkˈsept/` \| **`/əkˈsɛpt/`** ← 美音强制 ɛ |
   | object /ˈɒb.dʒekt/ \| /ˈɑːb.dʒekt/ | `/ˈɒbdʒekt/` \| **`/ˈɑːbdʒɛkt/`** ← 去音节点 + 美音 ɛ |
   | record /ˈrekɔːd/ \| /ˈrekɔːrd/ | `/ˈrekɔːd/` \| **`/ˈrɛkɚd/`** ← ɜ→ɛ、音节末 r→ɚ |
   | water /ˈwɔːtə(r)/ \| /ˈwɔːtər/ | `/ˈwɔːtə(r)/` \| **`/ˈwɔːtɚ/`** |
   | any word with `ɡ` | `ɡ` → **`g`** |
   | about /əˈbaʊt/ \| /əˈbaʊt/ | `/əˈbaʊt/` \| `/əˈbaʊt/`（英美同音就都写一样的） |
   | royal /ˈrɔɪəl/ \| /ˈrɔɪəl/ | `/ˈrɔɪəl/` \| **`/ˈrɔɪɚl/`** |

2. **英美词典不一致时**：以「剑桥词典的 UK 音 + 剑桥词典的 US 音」为基准，再按 §2 转换。
3. **英音词典给的是「连读音」时**（如 handkerchief 给 `/ˈhæŋkə(r)ʃɪf/`）：house style 的 `(r)` 用法见 §2.5，**严格照 §2.5**，不要照抄词典的括号位置。
4. **词典给多个读音时**：取**现代英语最常用义**的那个（§2.4）。
5. **查不到 / 不确定**：写 `TODO`（§3.5），**不要硬编一个像模像样的音标**。宁可留 TODO，我后面来裁定。

> 一句话：**查资料是为了拿到「这个词到底怎么读」，但最终写出来的形式一律按 §2 归一化。**

---

## 2. 规则全文（house style，最高优先级）

### 2.1 符号体系

| | 英音（UK / RP） | 美音（US / GA） |
|---|---|---|
| 长元音 | `iː uː ɔː ɑː ɜː` | `iː uː ɔː ɑː` |
| 短元音 | `ɪ ʊ e æ ʌ ɒ ə` | `ɪ ʊ ɛ æ ʌ ɑː ə` |
| 双元音 | `eɪ aɪ ɔɪ əʊ aʊ ɪə eə ʊə` | `eɪ aɪ ɔɪ oʊ aʊ ɪɚ ɛɚ ʊɚ` |
| 儿化元音 | **不写 `ɚ` `ɝ`** | `ɚ` `ɝ` `ɪɚ` `ɛɚ` `ʊɚ` `ɑːɚ` `ɔːɚ` |
| r | 辅音写 `r`（**不写 `ɹ` `ɻ` `ɽ`**） | 辅音写 `r`，音节末写 `ɚ`/`ɝ` |

- 音标**带首尾斜杠**：`/ˈbetə/`
- IPA 专用 `ɡ` **禁用**，一律写普通 `g`
- **英音非儿化**：不用 `ɚ ɝ`；元音用 `e`（不是 `ɛ`）
- **美音儿化**：元音用 `ɛ`（不是 `e`）；**保留长度标记 `ː`**
- **不写**音节点 `.`、**不写**连字符 `͡`、**不写**方括号 `[]`
- 冒号长音 `:` 禁用，用 `ː`
- 多音节词标主重音 `ˈ`，次重音 `ˌ`

### 2.2 R2 —— 英音 /e/ → 美音一律写 `ɛ`（最重要的一条）

```
accept   /əkˈsept/  | /əkˈsɛpt/
address  /əˈdres/   | /əˈdrɛs/
object   /ˈɒbdʒekt/| /ˈɑːbdʒɛkt/
collect  /kəˈlekt/  | /kəˈlɛkt/
subject  /ˈsʌbdʒekt/| /ˈsʌbdʒɛkt/
```

**只有两类例外：**

| 例外 | 例 |
|---|---|
| `access` 系（美音确实是紧张 /e/，两边都写 `e`） | access、accessory、accessaries、accessible、accessibility、accessor |
| 法语借词（词典确认美音写 /e/，不按 R2 改成 /ɛ/） | cassette、omelette、penchant |

> ⚠️ 这条跟剑桥词典**不一样**：剑桥的 accept 美音写 `/əkˈsept/`（e），house style 强制 `/əkˈsɛpt/`（ɛ）。
> **这是本库刻意的选择**（面向中国学习者），必须照做。

**英音本来就写 `ə` 的 → 美音也写 `ə`**（不要写 e，也别写 ɛ）：

```
absent accent accident student resident patient moment comment
agreement element instrument development statement requirement
government parliament restaurant apartment employment management
```

### 2.3 R3 —— 美音里 r 怎么合并

- **元音 + r + 辅音** → 合并成 `ɚ`（或 `ɝ`）
  ```
  record   /ˈrekɔːd/ | /ˈrɛkɚd/
  aboard   /əˈbɔːd/   | /əˈbɔːɚd/
  abort    /əˈbɔːt/   | /əˈbɔːɚt/
  airport  /ˈeəpɔːt/  | /ˈɛɚpɔːɚt/
  ```
- **元音 + r + 元音** → **保留裸 r**
  ```
  moreover /mɔːrˈoʊvər/
  narrative /ˈnærətɪv/
  dictionary /ˈdɪkʃənri/
  ```

### 2.4 R4 —— 一词多义，取「现代英语最常用义」

```
read    → /riːd/    （动词现在时优先，不是 /red/）
object  → /ˈɒbdʒekt/（名词优先，不是动词 /əbˈdʒekt/）
minute  → /ˈmɪnɪt/  （"分钟"优先，不是 /ˈmɪnjuːt/）
produce → /prəˈdjuːs/（动词优先）
live    → /lɪv/     （动词优先）
wind    → /wɪnd/    （名词优先）
use     → /juːz/    （动词优先）
desert  → /ˈdezət/  （名词"沙漠"优先，不是动词 /dɪˈzɜːt/）
```

### 2.5 R5 —— 英音 `(r)` 标记

| 情形 | 写法 | 例 |
|---|---|---|
| r 在**词尾** | `(r)` | car /kɑː(r)/、water /ˈwɔːtə(r)/、four /fɔː(r)/ |
| r 在**哑音 e** 前 | `(r)` | after /ˈɑːftə(r)/、teacher /ˈtiːtʃə(r)/、here /hɪə(r)/ |
| r 被前面的**儿化元音吸收** | **不写 r** | work /wɜːk/、farm /fɑːm/、first /fɜːst/、hard /hɑːd/、word /wɜːd/ |
| r 在**元音**前 | 写**裸 r** | moreover /mɔːrˈoʊvər/、narrative /ˈnærətɪv/ |
| r 在**辅音前、未被吸收** | 写**裸 r** | handkerchief /ˈhæŋkərʃɪf/ |

> **重点 1**：RP 里 **r 在辅音前不读**。这几种要**删掉 r**：
> ```
> mortality   /mɔːˈtæləti/   | /mɔːɚˈtæləti/
> narcotic    /nɑːˈkɒtɪk/    | /nɑːɚˈkɑːtɪk/
> nearby      /ˌnɪˈbeɪ/      | /ˌnɪɚˈbaɪ/
> morphology  /mɔːˈfɒlədʒi/  | /mɔːɚˈfɑːlədʒi/
> ```
> 美音这几个词的 r **读出来且儿化**。
>
> **重点 2**：`handkerchief` 的 r **不吸收**（前面是普通 `ə` 不是儿化元音），英音要写出来 → `/ˈhæŋkərʃɪf/`。

### 2.6 R6 —— 英 `ɒ` → 美 `ɑː` 还是 `ɔː`

- **默认：英 `ɒ` → 美 `ɑː`，但先核对词典，不能只凭例外表是否列出该词来决定。**
  ```
  cot /kɒt/ | /kɑːt/   dog /dɒg/ | /dɑːg/   hot /hɒt/ | /hɑːt/
  stop /stɒp/ | /stɑːp/  box /bɒks/ | /bɑːks/  shop /ʃɒp/ | /ʃɑːp/
  lot /lɒt/ | /lɑːt/     lodge /lɒdʒ/ | /lɑːdʒ/  logic /ˈlɒdʒɪk/ | /ˈlɑːdʒɪk/
  lobby /ˈlɒbi/ | /ˈlɑːbi/  mailbox /ˈmeɪlbɒks/ | /ˈmeɪlbɑːks/
  off /ɒf/ | /ɑːf/  office /ˈɒfɪs/ | /ˈɑːfɪs/  often /ˈɒfən/ | /ˈɑːfən/
  oblong /ˈɒblɒŋ/ | /ˈɑːblɑːŋ/
  ```
- **已确认的 GA /ɔː/ 词 → 美 `ɔː`**（表内读音照用；此表不是完整词典）：
  ```
  long longer longest longevity longing longitude long-lasting long-range long-standing
  lost loss lorry lofty log cost costly cough cross crossing coral moral
  law lawyer saw talk walk chalk fault vault storm born torn worn fork pork
  horse course court source awful awe majority recall orange oracle orator oratorio porch abhorrent origin
  ```
- 上述 `/ɔː/`、BATH、TRAP 和其他词汇例外表都是**已确认项，不保证穷尽**。对每个涉及 R6 的词，都按 §1.3 核对 UK / US 词典读音；若常见美音与默认值不同，即使尚未列入表中，也应采用常见读音并把该词补入对应词表。词典读音有分歧时选美音中使用最普遍的读法；仍无法判断则写 `TODO`，不要按默认值猜。
- R6 只决定元音类别，**不覆盖 R3 的儿化规则**。例如 `dark` 的英音是 `/dɑːk/`，美音须保留儿化 r，写 `/dɑːɚk/`。
- **`au-` 前缀族 → 美 `ɔː`**：
  ```
  author audible audience audio audit auditor auditorium auditory authorize auto
  autobiography autobiographical autocrat automate automated automatic automatically
  automation automobile automotive
  例外：atomic /əˈtɑːmɪk/、atomization、autopsy /ˈɔːtɑːpsi/、autonomy /ɔːˈtɑːnəmi/
  ```
- **BATH 类**（英 `ɑː` → 美 `æ`）：
  ```
  after class cast bath half path answer aunt example grass chance dance glance last
  pass past plant laugh rather staff advantage craft draft
  ```
- **TRAP 类**（英 `ɑː` → 美 `ɑː`，不变）：dark darling dart harsh
- **其他已确认的英 `ɑː` → 美 `æ` 词汇差异**（不按 BATH/TRAP 词根类推）：
  ```
  photograph photographs panorama
  ```

### 2.7 R6 附表 B —— 派生词跟根词同族

根词是 BATH 类 → 派生词也是；根词是 TRAP 类 → 派生词也是。

```
last  /lɑːst/ | /læst/       →  lasting  /ˈlɑːstɪŋ/ | /ˈlæstɪŋ/
cast  /kɑːst/ | /kæst/       →  casting  /ˈkɑːstɪŋ/ | /ˈkæstɪŋ/
dark  /dɑːk/  | /dɑːɚk/      →  darkness /ˈdɑːknəs/ | /ˈdɑːɚknəs/
```

**规则**：写派生词前，先想想根词属于哪一类（BATH / TRAP / 普通 ɑː），派生词跟着走。

### 2.8 R8 / R9 —— 儿化符号

- **R8**：词尾裸 r 的词，**美音写 `ɚ`（不要写 `(r)`，也不要用 `ər`）**
  ```
  bare /beə(r)/ | /bɛɚ/     bear /beə(r)/ | /bɛɚ/
  where /weə(r)/ | /wɛɚ/   wear /weə(r)/ | /wɛɚ/
  tear /teə(r)/ | /tɛɚ/    there /ðeə(r)/ | /ðɛɚ/
  ```
- **R9**：RP `/eə/` → 美 `/ɛɚ/`；`/ɪə/` → `/ɪɚ/`；`/ʊə/` → `/ʊɚ/`

### 2.9 拿不准 → 写 TODO

**不要硬编。** 格式：`词<TAB>TODO<TAB>TODO`，并在最后单列清单。

---

## 3. 输出格式

### 3.1 结构

**纯 TSV 文本**，每行一个词，**3 列，Tab 分隔**：

```
词<TAB>/英音/<TAB>/美音/
```

分批交付时，每批前加一行分隔标记（**这行不是数据，会被我剥掉**）：

```
### batch-23
neurology	/nɪˈrɒlədʒi/	/nɪˈrɑːlədʒi/
…
```

- **不要**用 Markdown 代码围栏（```）包裹 —— 我要直接拿到纯文本
- **不要**写表头行
- **不要**写注释行、空行、编号、页码
- 顺序必须**严格按 §4 的词表顺序**，一个不漏、一个不多、**不重复**
- 列分隔符必须是**一个真正的 Tab 字符（U+0009）**，不是空格、不是多个空格

> ⚠️ **Tab 最容易出错**：很多聊天界面 / Markdown 渲染会把 Tab 变成空格。
> 交付前请确认每行是 `词` + Tab + `/英音/` + Tab + `/美音/`。
> 如果你的输出环境会把 Tab 转成空格，请**明确告诉我「用空格了」**，我这边能自动转回。

### 3.2 当前项目目录直写模式（**本任务就用这个**）

**工作目录（相对于项目根目录）**：

```
英语音标/
```

- 本文件（`TASK.md`）位于 **`英语音标/TASK.md`**
- **所有产出必须写进 `英语音标/icoming/`**，不要写到别处

```
英语音标/
├── TASK.md              ← 你正在读的这个文件（只读，别改）
└── icoming/             ← ★ 你把产出全部写这里
    ├── batch-23.tsv
    ├── batch-24.tsv
    └── batch-25.tsv
```

**规则**：

| 项 | 要求 |
|---|---|
| **产出目录** | **`英语音标/icoming/`（唯一允许的位置）** |
| 文件名 | `batch-XX.tsv`，XX 是批次号（两位，如 `batch-23.tsv`） |
| 编码 | **UTF-8 无 BOM** |
| 换行 | **LF**（不是 CRLF） |
| 分隔符 | **一个真正的 Tab 字符（U+0009）** |
| 每文件 | 一个批次，300 行（batch-38 是 151 行） |
| 文件末尾 | 有一个换行符 |
| 内容 | **只有数据行**，不要表头、不要注释、不要代码围栏、不要 Markdown |
| 别的文件 | 除了 `英语音标/icoming/` 里的批次文件，**不要在项目中新增/修改任何其他文件** |

> `英语音标/icoming/` 里已有一个 `_README.md`（下划线开头，收料脚本会跳过），是给你看的落料说明，**不用管它，也不要改它**。

**并行避让**：多个模型同时干的话，各写各的批次号，天然不撞。
万一两个模型做了同一批 —— 用 `batch-23-a.tsv` / `batch-23-b.tsv` 区分，**不要覆盖对方的文件**，我这边会挑更全的那份。

**写完自查**：确认文件里 Tab 真的存在（`cat -A` 能看到 `^I`），行数对得上，末尾有换行。

> 我这边的收料脚本能直接读这个目录：
> ```
> node tmp/manual-retry/handwrite/ingest.mjs 英语音标/icoming
> ```
> 它会自动挑出每批**行数最多的那份**，然后报缺词/多词/重复/顺序，并落盘到 `batches/`。

---

### 3.3 怎么交付给我

两种都行，挑一种：

**A. 存成文件**（**推荐，也是本任务的默认做法**）
- 保存为**纯文本**（`.txt` 或 `.tsv`），文件名 `batch-23.tsv`、`batch-24.tsv` …（一个批次一个文件）
- 放进 **`英语音标/icoming/`**（§3.2 的产出目录）
- 如果你一次做了多个批次，就存成一个文件 `batch-23-28.tsv`，文件内用 `### batch-24` 这样的分隔标记隔开

**B. 直接贴在对话里**
- 贴**原始文本**，不要包在代码围栏里
- 一次贴一个批次最稳

> 两种方式我都能收。**收完我这边会自己跑校验 + 入库**，你不用管后续。

### 3.4 真实样例（已完成的 6,802 词里的行，照这个风格）

```
abandon	/əˈbændən/	/əˈbændən/
abbreviate	/əˈbriːvieɪt/	/əˈbriːvieɪt/
abnormal	/æbˈnɔːm(ə)l/	/æbˈnɔːɚl/
abhor	/əbˈhɔː(r)/	/əbˈhɔːɚ/
abhorrent	/əbˈhɒrənt/	/əbˈhɔːrənt/
aboard	/əˈbɔːd/	/əˈbɔːɚd/
abort	/əˈbɔːt/	/əˈbɔːɚt/
after	/ˈɑːftə(r)/	/ˈæftɚ/
class	/klɑːs/	/klæs/
car	/kɑː(r)/	/kɑːɚ/
water	/ˈwɔːtə(r)/	/ˈwɔːtɚ/
object	/ˈɒbdʒekt/	/ˈɑːbdʒɛkt/
accept	/əkˈsept/	/əkˈsɛpt/
address	/əˈdres/	/əˈdrɛs/
record	/ˈrekɔːd/	/ˈrɛkɚd/
read	/riːd/	/riːd/
minute	/ˈmɪnɪt/	/ˈmɪnɪt/
produce	/prəˈdjuːs/	/prəˈduːs/
abolish	/əˈbɒlɪʃ/	/əˈbɑːlɪʃ/
```

> 注意 `abnormal` 用了可选音段 `(ə)` —— 英音末尾元音可写可不写时，用 `(ə)` 表示。

### 3.5 不确定怎么写

```
someword	TODO	TODO
```

### 3.6 特殊词

| 类型 | 处理 |
|---|---|
| **缩写词** | 按**全称**写。例：`dr` → `/ˈdɒktə(r)/` \| `/ˈdɑːktɚ/` |
| **含空格的复合词** | IPA 内部**用空格**分隔。例：`ice cream` → `/ˈaɪs kriːm/` |
| **含连字符的词** | IPA 内部**连写**。例：`t-shirt` → `/ˈteɪʃɜːt/` |
| **敏感词条**（`fagot` 之类） | **原样处理**，不删不改不回避 |

---

## 4. 完整词表（4,651 词，严格按此顺序）

下面每批的词**一行一个**，顺序即输出顺序。

```text
**batch-23** （300 词）

neurology
neuron
neurosis
neurotic
neurotransmitter
neutral
neutralize
neutron
never
nevertheless
new
newly
news
newscast
newspaper
newspapers
newsstand
next
nibble
nice
nicety
niche
nickel
nickname
nicotine
niece
night
nightmare
nil
nimble
nine
nineteen
ninety
ninth
nitrogen
no
no.
nobility
noble
nobody
nocturnal
nod
noise
noisily
noisy
nomadic
nominal
nominate
nominee
non-drinker
nonconformist
nonconformity
none
nonetheless
nonfiction
nonhuman
nonprofessional
nonsense
nontraditional
nonverbal
nonviolence
noodle
nook
noon
nor
norm
normal
normalization
normally
north
northeast
northern
northward
northwards
northwest
nose
nostalgia
not
notable
notably
notary
notate
notation
notch
note
notebook
noted
notes
noteworthy
nothing
notice
noticeable
notification
notify
notion
notorious
notoriously
notwithstanding
nought
noun
nourish
nourishing
nourishment
novel
novelist
novelty
november
novice
now
nowadays
nowhere
noxious
nuance
nuclear
nuclei
nucleus
nuisance
null
nullify
numb
number
numerical
numerous
nun
nurse
nursery
nursing
nurture
nut
nutrient
nutriment
nutrition
nutritional
nutritious
nuts
nylon
oak
oar
oasis
oath
obedience
obedient
obese
obey
objection
objective
objectives
obligated
obligation
obligatory
oblige
obliging
oblique
obliterate
oblivion
oblivious
oblong
obloquy
obnoxious
obscene
obscure
observance
observation
observatory
observe
observer
obsess
obsessed
obsession
obsolete
obstacle
obstinate
obstruct
obstruction
obtain
obtainable
obtrude
obviate
obvious
obviously
occasion
occasional
occasionally
occupant
occupants
occupation
occupational
occupy
occur
occurrence
ocean
oceania
october
octopus
odd
oddly
odds
odor
odorless
odour
odyssey
of
off
offence
offend
offensive
offer
offhand
office
officer
official
offset
offshore
offspring
often
oh
ohm
ohp
oil
oilfield
ok
okay
old
olfactory
olive
olympic
omelette
omen
ominous
omit
on
once
one
oneself
ongoing
onion
online
onlooker
only
onset
onslaught
onto
onward
onwards
ooze
opaque
open
open-book
opener
opening
opera
operate
operation
operational
operator
opinion
opium
opponent
opportunities
opportunity
oppose
opposed
opposing
opposite
opposition
oppress
opt
optic
optical
optics
optimal
optimism
optimist
optimistic
optimize
optimum
option
optional
options
optometrist
opulence
or
oracle
oral
orange
oration
orator
oratorio
orbit
orbital
orchard
orchestra
orchid
ordeal
order
orderly
ordinance
ordinarily
ordinary
ore

**batch-24** （300 词）

organ
organic
organically
organise
organiser
organism
organization
organize
organizer
orient
oriental
orientation
origin
original
originality
originally
originate
ornament
ornamental
ornamentation
orphan
orthodox
oscillate
osprey
ostensible
ostentation
other
otherwise
ottawa
ouch
ought
ounce
ours
ourselves
oust
out
outbreak
outcast
outcome
outdated
outdo
outdoor
outdoors
outer
outermost
outfit
outgoing
outgrow
outgrowth
outing
outlast
outlaw
outlet
outline
outlook
outlying
outmoded
output
outrage
outrageous
outright
outset
outside
outskirt
outskirts
outspoken
outstanding
outstrip
outward
outwards
outweigh
outwit
oval
ovation
oven
over
overall
overbalance
overbearing
overburden
overcast
overcharge
overcoat
overcome
overconfident
overdue
overestimate
overflow
overhang
overhaul
overhead
overhear
overlap
overlapping
overload
overlook
overnight
overpass
override
overrule
overrun
overseas
oversecretion
oversee
oversight
overt
overtake
overtax
overtaxed
overthrow
overtime
overtire
overture
overturn
overweight
overwhelm
overwhelming
overwhelmingly
overwrought
owe
owing
owl
own
owner
ownership
ox
oxen
oxford
oxide
oxidize
oxygen
oyster
ozone
p.m.
pace
pacific
pacify
pack
package
packaging
packed
packer
packet
pact
pad
paddle
paddler
page
pageant
pages
pail
pain
painful
painstaking
paint
painter
painting
pair
pal
palace
palatable
pale
paleontologist
palette
palm
palpitate
pamper
pamphlet
pan
panacea
pancake
pancreas
panda
pane
panel
panic
panorama
pant
panther
pantry
pants
paper
paperback
papers
paperwork
parachute
parade
paradigm
paradise
paradox
paradoxical
paradoxically
paragraph
parallel
paralyse
paralysis
paralyze
parameter
paramount
paranoia
paraphernalia
paraphrase
parapsychology
parasite
parasitic
parcel
parch
pardon
parent
parental
parents
paris
park
parking
parliament
parliamentary
parlor
parody
parrot
parry
part
part-time
partial
partially
participant
participants
participate
particle
particular
particularly
particulate
parties
partisan
partition
partly
partner
party
pass
passage
passenger
passengers
passerby
passion
passionate
passive
passport
past
paste
pastel
pastime
pasture
pat
patch
patent
paternal
paternity
pathetic
pathogen
pathos
pathway
patience
patient
patients
patriarch
patriarchal
patricide
patriot
patriotic
patriotism
patrol
patroller
patron
patronage
patronizing
pattern
patterns
paucity
pauper
pause
pave
pavement
paw
pay
payable
paycheck
payment
payoff
pea
peace
peaceful
peach
peacock
peak
peanut
pear
pearl
peasant
peasants
pebble
peck

**batch-25** （300 词）

peculate
peculiar
peculiarity
pedagogic
pedagogical
pedagogy
pedal
pedestrian
pedlar
peel
peep
peer
peerless
pen
penal
penalty
pence
penchant
pencil
pendant
pending
pendulum
penetrate
penetrating
penetration
penicillin
peninsula
pennies
penny
pension
pensive
penury
people
pepper
per
per capita
perceive
percent
percentage
perceptible
perception
perceptive
perceptual
perch
percolate
percussion
perennial
perennially
perfect
perfection
perfectly
perform
performance
performer
perfume
perhaps
peril
perilous
perimeter
period
periodic
periodical
periodically
peripheral
periphery
periscope
perish
perishable
perjury
perks
permanent
permanently
permeable
permeate
permissible
permission
permissive
perpendicular
perpetual
perpetuate
perplex
perplexing
perplexity
persecute
perseverance
persevere
persist
persistence
persistent
person
personal
personality
personally
personnel
perspective
perspiration
perspire
persuade
persuasion
persuasive
pertain
pertinent
perturb
pervade
pervasive
perverse
pervert
pessimism
pessimistic
pest
pester
pesticide
pestilence
pestilential
pet
petal
petition
petrifaction
petrify
petrol
petroleum
pets
petty
pharmaceutical
pharmacy
phase
phd
phenomena
phenomenal
phenomenally
phenomenon
philanthropic
philanthropy
philharmonic
philology
philosopher
philosophy
phlegmatic
phobia
phone
phone-in
phonetic
phonetics
photo
photocopies
photocopy
photoelectric
photograph
photographer
photographic
photographs
photography
photojournalism
photos
photosensitive
photosphere
photosynthesis
phrase
physical
physically
physician
physicist
physics
physiological
physiology
physique
pianist
piano
pick
pickle
pickup
picnic
picture
pictures
picturesque
pie
piece
piecemeal
pier
pierce
piety
pig
pigeon
pigment
pile
pilferage
pilgrim
pill
pillar
pillow
pills
pilot
pimple
pin
pinch
pine
pineapple
pinhead
pinion
pink
pinnacle
pinpoint
pint
pioneer
pioneering
pious
pipe
pipeline
pique
piracy
pirate
pistol
piston
pit
pitch
pitcher
pitiful
pity
pivot
pivotal
placard
placate
place
placement
places
placid
plagiarism
plagiarize
plague
plain
plainly
plainspoken
plaintiff
plaintive
plan
plane
planet
planetarium
planetary
plank
plankton
planner
planners
planning
plant
plantation
planting
plants
plash
plasma
plaster
plastic
plate
plateau
platelike
platform
platitude
platitudinous
plausible
play
player
playground
playmate
playroom
playwright
plaza
plea
plead
pleasant
please
pleased
pleasing
pleasure
pledge
plentiful
plenty
pliable
pliant
plight
plot
plough
plow
pluck
plug
plumage
plumb
plumber
plumbing
plummet
plump
plunder
plunge
plural
plus
plutocrat
ply
pneumatic
pneumonia
pocket
pocketbook

**batch-26** （300 词）

poem
poet
poetry
point
pointed
pointless
poise
poison
poisonous
poke
polar
polarity
polarize
pole
police
policeman
policy
polish
polished
polite
politic
political
politician
politics
poll
pollen
pollinate
pollination
pollinator
pollutant
pollute
pollution
polygon
polygonal
polymer
pompous
pond
ponder
ponderous
pool
pop
popcorn
pope
popular
popularity
population
populous
porcelain
porch
porcupine
pore
pork
porous
porpoise
porridge
port
portable
portend
porter
portfolio
portion
portrait
portraitist
portraiture
portray
portrayal
portuguese
pose
position
positions
positive
positively
possess
possession
possibility
possible
possibly
post
postage
postal
postbox
postcard
postcode
postdate
poster
posterity
postgraduate
posthumous
postman
postmaster
postoperative
postpone
postscript
postulate
posture
postwar
pot
potash
potassium
potato
potent
potential
potentiality
potion
potted
potter
pottery
poultry
pounce
pound
pounds
pour
poverty
powder
power
powerful
practicable
practical
practicality
practically
practice
practise
practitioner
pragmatic
prairie
praise
prate
pray
prayer
preach
precarious
precaution
precautions
precede
precedence
precedent
preceding
precious
precipice
precipitate
precipitation
precipitous
precise
precision
preclude
precursor
predator
predatory
predecessor
predestine
predict
predictability
predictable
prediction
predictive
predisposition
predominant
predominantly
predominate
preeminent
prefabricated
preface
prefer
preferable
preference
pregnancy
pregnant
prehistoric
prejudice
preliminary
prelude
premature
premier
premise
premium
preoccupation
preparation
prepare
preponderance
preposition
prerequisite
prerogative
presage
prescribe
prescribed
prescription
presence
presentation
presently
preservation
preservative
preserve
preset
preside
presidency
president
press
pressure
prestige
prestigious
presumably
presume
presumption
presumptuous
pretend
pretense
pretension
pretentious
pretext
pretty
prevail
prevailing
prevalence
prevalent
prevaricate
prevent
prevention
preview
previous
previously
prey
price
prick
pride
priest
primal
primarily
primary
primate
prime
primitive
primordial
prince
princess
principal
principally
principle
print
printed
printer
printing
prior
priorities
priority
prism
prison
prisoner
pristine
privacy
private
privilege
prize
prizes
probability
probable
probably
probation
probe
probity
problem
problems
procedure
proceed
proceeding
proceeds
process
processing
procession
proclaim
proclivity
procure
prod
prodigal
prodigious
prodigy
producer
product
production
productive
productivity
products
profane
profess
profession
professional
professionalism
professions
professor
proficiency
proficient
profile
profit
profitable
profitless
profits
profound
profoundly
profuse
progenitor
progeny

**batch-27** （300 词）

prognostic
program
programme
progression
progressive
prohibit
prohibition
prohibitive
prohibitively
projecting
projection
projectionist
projector
proliferate
proliferation
prolific
prologue
prolong
prominence
prominent
promise
promising
promote
promoter
promotion
prompt
promptly
promulgate
prone
pronghorn
pronoun
pronounce
pronounced
pronunciation
proof
proofread
prop
propaganda
propagate
propagation
propel
propellant
propeller
propensity
proper
properly
property
prophecy
prophet
propitiate
proponent
proportion
proportional
proposal
propose
proposition
propound
proprietor
proprietorship
propriety
propulsion
prorogue
proscribe
prose
prosecute
prosecutor
prospect
prospecting
prospective
prospector
prospectus
prosper
prosperity
prosperous
protagonist
protect
protection
protectionist
protective
protein
protend
protest
protocol
proton
prototype
prototypical
protract
protrude
protruding
proud
prove
proverb
provide
provided
provident
province
provincialism
provision
provisional
provocation
provocative
provoke
provost
proximity
proxy
prudence
prudent
prune
pry
pseudonym
psyche
psychiatric
psychiatry
psychoanalysis
psycholinguistics
psychological
psychologist
psychology
pub
public
publication
publicity
publicize
publicly
publish
pudding
puddle
pueblo
puff
pull
pulley
pulp
pulsate
pulse
pump
pumpkin
punch
punctual
punctuate
punctuation
puncture
pungent
punish
punishment
pupil
puppet
puppy
purchase
pure
purely
purest
purge
purification
purified
purify
purity
purple
purport
purpose
purse
pursue
pursuit
push
put
puzzle
puzzled
puzzling
pyjamas
pyramid
quadrilateral
quail
quaint
quake
qualification
qualifications
qualified
qualify
qualitative
quality
quandary
quantify
quantitative
quantity
quarrel
quarry
quart
quarter
quarterly
quartz
queen
queer
quell
quench
query
quest
question
questionable
questionnaire
questions
queue
quibble
quick
quicken
quiescent
quiet
quilt
quilter
quirk
quit
quite
quiver
quiz
quota
quotation
quote
rabbit
race
racial
rack
racket
radar
radial
radiant
radiate
radiation
radiator
radical
radically
radio
radioactive
radioactivity
radish
radium
radius
raft
rag
rage
ragged
ragtime
raid
rail
railroad
railway
rain
rainbow
raincoat
rainfall
rainforest
rainwater
rainy
raise
raisin
rake
rally
ramble
ramp
rampant
ranch
rancher
ranching
rancor
random
range
rank
ransom
rant
rap
rapacious
rape
rapid
rapidity
rapidly
rapture
rare
rarefy
rarely
rascal
rash
rashly
rat
rate
ratify
rating
ratio
ration
rational
rationing
rattle
rattlesnake
raucous
ravage
rave
raven
ravenous
ravine
ravish
raw
rawhide
ray
rayon

**batch-28** （300 词）

raze
razor
reach
react
reaction
reactor
reader
readers
readily
reading
readjust
ready
real
realise
realism
realistic
reality
realization
realize
really
realm
reap
rear
rearrange
reason
reasonable
reasoning
reasons
reassurance
reassure
rebate
rebel
rebellion
rebellious
rebroadcast
rebuild
rebuke
rebut
recall
recant
recapitulate
recede
receipt
receive
receiver
recent
recently
receptacle
reception
receptionist
receptive
receptor
recession
recipe
recipient
reciprocal
recital
recite
reckless
reckon
reclaim
reclamation
recline
recluse
recognise
recognition
recognize
recoil
recollect
recollection
recommend
recommendation
recompose
reconcile
reconciliation
reconstruct
reconstruction
recorder
recording
records
recount
recourse
recover
recovery
recreation
recreational
recruit
recruitment
rectangle
rectangular
rectify
recur
recurrence
recurrent
recurring
recycle
recycled
recycling
red
reddish
redeem
redirect
redress
reduce
reduction
redundancy
redundant
reed
reef
reek
reel
refer
referee
referees
reference
referendum
refine
refined
refinement
refinery
reflect
reflectance
reflection
reflexion
reformer
reformism
refraction
refrain
refresh
refreshing
refreshment
refreshments
refrigerant
refrigerate
refrigeration
refrigerator
refuge
refugee
refund
refurbish
refusal
refute
regard
regarding
regardless
regards
regenerate
regeneration
regenerative
regime
regimen
regiment
regimentation
region
regional
register
registrar
registration
regret
regular
regularity
regularly
regulate
regulation
regulations
regulatory
rehabilitate
rehabilitation
rehearsal
rehearse
reheating
reign
reigning
reimburse
rein
reinforce
reinforced
reinterpretation
reiterate
reject
rejection
rejoice
rejuvenate
rekindle
relapse
relate
related
relation
relations
relationship
relative
relatively
relativity
relax
relaxation
relaxed
relay
release
relegate
relentless
relevance
relevant
reliability
reliable
reliance
reliant
relic
relief
relieve
relieved
religion
religious
relinquish
relish
reluctant
rely
remain
remainder
remaining
remains
remark
remarkable
remarkably
remedy
remember
remind
reminder
remit
remittance
remnant
remorse
remote
removal
remove
renaissance
rend
render
rendering
rendezvous
rendition
renew
renewable
renewal
renounce
renovate
renovation
renowned
rent
rentable
rental
renunciation
reorient
repair
repairs
repatriate
repay
repeal
repeat
repeatedly
repel
repent
repertoire
repertory
repetition
repetitive
replace
replacement
replenish
replica
replicate
reply
report
reporter
reports
represent
representation
representative
repress
repression
repressive
reproach
reproduce
reproduction
reproductive
reptile
republic
republican
repudiate
repulse
repulsive
reputation
repute
reputed
request
require
requirement
requisite
requital
reschedule
rescue

**batch-29** （300 词）

research
researcher
resemblance
resemble
resent
resentful
resentment
reservation
reserve
reservior
reservoir
reshape
reside
residence
resident
residential
residents
residual
residue
resign
resignation
resilience
resin
resist
resistance
resistant
resolute
resolution
resolve
resonance
resonant
resort
resource
resources
respect
respectable
respectful
respective
respectively
respiration
respiratory
respond
respondents
response
responsibility
responsible
responsive
rest
restaurant
restaurants
restless
restoration
restore
restrain
restraint
restrict
restriction
restrictive
result
resultant
results
resume
retail
retailer
retails
retain
retard
retell
retention
retentive
reticence
reticent
retire
retirement
retool
retort
retract
retreat
retribution
retrieve
retriever
retrograde
retrospect
retrospection
retrospective
return
reunion
reuse
reveal
revelation
revenge
revenue
reverberate
revere
revered
reverence
reverent
reverently
reverse
reversible
revert
review
reviewer
revile
revise
revision
revitalization
revival
revive
revoke
revolt
revolution
revolutionary
revolutionize
revolve
reward
rewind
rewrite
rhetoric
rhinoceros
rhyme
rhythmic
rhythmical
rib
ribbon
rice
rich
rid
riddle
ride
rider
riders
ridge
ridicule
ridiculous
rifle
rift
rig
right
righteous
rigid
rigidity
rigor
rigorous
rigour
rim
ring
rinse
riot
rip
ripe
ripen
ripple
rise
rising
risk
risks
risky
rite
ritual
rival
rivalry
river
rivers
rivet
road
roam
roar
roast
rob
robber
robbery
robe
robot
robots
robust
rock
rocket
rocks
rocky
rod
rodent
roe
role
roll
roller
roman
romance
romantic
roof
room
roommate
roost
rooster
root
rope
rose
rot
rotary
rotate
rotation
rote
rotten
rough
roughly
round
roundabout
rounded
rouse
route
routine
routinely
row
rows
royal
royalty
rub
rubber
rubbery
rubbish
rubble
ruby
rude
rudimentary
ruffian
ruffle
rug
rugby
rugged
ruin
ruinous
ruins
rule
ruler
rules
rumble
ruminate
rumor
rumour
run
runner
running
runoff
rupture
rural
rush
russia
russian
rust
rustic
rustproof
rusty
rut
ruthless
saber
sabotage
sac
sack
sacred
sacrifice
sad
saddle
sadly
sadness
safari
safe
safeguard
safely
safety
saga
sagacious
sail
sailing
sailor
saint
sake
salad
salary
sale
sales
salesgirl
salesman
saleswoman
salient
saline
salinity
saliva
sallow
salmon
salt
saltiness
salty
salutary
salute
salvage
salvation
same
sample
sanctimonious
sanction

**batch-30** （300 词）

sanctuary
sand
sandwich
sandy
sane
sanitary
sanitation
sanity
sap
sapience
sapphire
sarcasm
sarcastic
sardine
sardonic
satellite
satiate
satire
satiric
satirical
satirist
satisfaction
satisfactorily
satisfactory
satisfy
saturate
saturated
saturation
saturday
saturn
sauce
saucer
sausage
savage
save
saving
savings
savor
saw
say
saying
scaffolding
scale
scaled
scalpel
scan
scandal
scant
scanty
scapegoat
scar
scarce
scarcely
scarcity
scare
scarf
scarlet
scathe
scatter
scavenger
scene
scenery
scenic
scent
sceptical
scheme
schism
scholar
scholarly
scholarship
school
schoolbag
schoolmate
science
scientific
scientist
scientists
scissors
scoff
scold
scoop
scope
scorch
score
scores
scorn
scornful
scotch
scotland
scotsman
scottish
scour
scout
scramble
scrap
scrape
scraping
scratch
scream
screed
screen
screw
screwdriver
scribble
script
scripture
scroll
scrub
scruple
scrupulous
scrupulously
scrutinize
scrutiny
scuba
scud
scuff
scuffle
sculpt
sculptor
sculptural
sculpture
scum
scurry
scuttle
sea
seabed
seafood
seagull
seal
seam
seaman
seamen
seamount
seaport
sear
search
seashell
seashore
seaside
season
seasonal
seasoned
seasoning
seat
seats
seaweed
seclude
seclusion
second-hand
secondary
secondhand
secondly
secret
secretary
secrete
secretin
secretion
sect
section
sectional
sector
secular
secure
securely
security
sedate
sedentary
sediment
sedimentary
seduce
see
seed
seedling
seek
seem
seemingly
seep
seethe
segment
segregate
seismic
seismograph
seismology
seize
seldom
select
selection
self
self-defense
self-discipline
self-sufficient
selfish
selfishness
sell
seller
semblance
semester
semiarid
semicircle
semiconductor
semiliterate
semimolten
seminar
seminate
senate
senator
send
senior
sensation
sensational
sense
senseless
sensibility
sensible
sensitive
sensitivity
sensor
sensory
sensuous
sentence
sentences
sentiment
sentimental
sentimentalism
sentimentalize
sentry
separately
separation
september
septic
sequence
sequester
serene
serenity
serial
series
serious
seriously
sermon
serpent
serrated
servant
serve
service
session
set
setback
setting
settle
settlement
settler
seven
seventeen
seventh
seventy
sever
several
severe
severely
sew
sewage
sewer
sewerage
sex
sexual
shabby
shackle
shade
shadow
shadowy
shady
shaft
shake
shaky
shale
shallow
sham
shamble
shame
shameful
shameless
shampoo
shanghai
shanty
shape
share
shark
sharp
sharpen
sharpener
sharply
shatter
shave
shaver
she
shear
sheath
sheathe
shed
sheep

**batch-31** （300 词）

sheer
sheet
shelf
shell
shellfish
shelter
sheltered
shepherd
sheriff
shield
shift
shifting
shilling
shimmer
shine
shingle
shining
shiny
ship
shipbuilding
shipload
shipment
shipwreck
shipwright
shirt
shiver
shoal
shock
shocked
shocking
shoe
shoes
shoot
shooting
shop
shopkeeper
shopping
shore
short
short-range
shortage
shortcoming
shortcut
shorten
shortfall
shorthand
shortly
shorts
shot
should
shoulder
shout
shove
shovel
show
shower
shred
shrewd
shriek
shrill
shrimp
shrine
shrink
shrinkage
shrivel
shrub
shrug
shuffle
shun
shut
shutter
shuttle
shy
shyness
sick
sicken
sickness
side
sidestep
sideway
sideways
siege
sieve
sift
sigh
sight
sightseeing
sign
signal
signature
significance
significant
signify
silence
silent
silica
silicate
silicon
silk
silly
silt
silver
silversmith
similar
similarity
similarly
simple
simplicity
simplify
simply
simulate
simultaneous
simultaneously
sin
since
sincere
sincerely
sincerity
sing
singe
singer
single
singular
sinister
sink
sinuous
sip
siren
sister
sit
site
sites
sitting-room
situated
situation
six
sixteen
sixteenth
sixth
sixty
size
sizes
skate
skateboard
skating
skeleton
skeptic
skeptical
skepticism
sketch
ski
skiing
skill
skilled
skillful
skillfully
skills
skim
skimp
skimpy
skin
skip
skipping
skirt
skulk
skull
sky
skyrocket
skyscraper
slab
slack
slacken
slag
slake
slam
slander
slang
slant
slap
slash
slate
slaughter
slave
slavery
slavish
sleep
sleeping
sleepy
sleeve
slender
slice
slide
slight
slightly
slim
slime
slimy
slip
slipper
slippery
slit
slogan
sloop
slope
sloping
sloppy
slot
sloth
slothful
slovenly
slow
slowly
slug
sluggish
slum
slumber
slump
sly
smack
small
smart
smash
smear
smell
smelly
smelting
smile
smog
smoke
smoker
smokers
smoking
smooth
smoothly
smother
smug
smuggle
snack
snacks
snag
snail
snake
snap
snarl
snatch
sneak
sneaker
sneer
sneeze
sniff
snippet
snob
snobbish
snore
snow
snowball
snowdrift
snowflake
snowman
snowstorm
snowy
snug
so
so-called
soak
soap
soar
soaring
sob
sober
soccer
sociable
social
socialism
socialist
society
sociology
sock
socket
socks
soda
sodium
sofa
soft
softball
soften
softly
softness
software
softwood
soil
sojourn
solar
solder
soldier
sole
solely
solemn
solicit
solicitor

**batch-32** （300 词）

solicitous
solid
solidarity
solidify
solitary
solitude
solo
soloist
soluble
solution
solvable
solve
solvent
some
somebody
somehow
someone
something
sometime
sometimes
somewhat
somewhere
son
song
soon
soothe
sophisticate
sophisticated
sophistication
sophomore
sore
sorrow
sorrowful
sorry
sort
soul
sound
soundproof
soup
sour
source
sources
south
southeast
southern
southwards
southwest
souvenir
souvenirs
sovereign
sovereignty
soviet
soy
soybean
space
space shuttle
spacecraft
spaceship
spacious
spade
spain
span
spangle
spanish
spanking
spare
sparingly
spark
sparkle
sparrow
sparse
sparsely
spatial
spawn
speak
speaker
speaking
spear
special
specialist
speciality
specialize
specialized
specially
specialty
species
specific
specifically
specification
specified
specify
specimen
speck
spectacle
spectacular
spectacularly
spectator
spectra
spectrum
speculate
speculation
speech
speed
speedy
spell
spelling
spend
spending
spew
sphere
spherical
spice
spicy
spider
spike
spiky
spill
spin
spinach
spinal
spine
spined
spineless
spinet
spinning
spiny
spiral
spirit
spiritual
spit
spite
splash
spleen
splendid
splendor
split
spoil
spoilage
spoken
spokesman
sponge
sponsor
spontaneity
spontaneous
spontaneously
spoon
spoonful
spoons
sporadic
sporadically
sport
sports
sportsman
sportswear
spot
spotless
spotlight
spouse
spout
sprawl
spray
spread
spring
springboard
springtime
springwater
sprinkle
sprint
sprout
spur
spurt
spy
squabble
squad
squall
squander
square
squarely
squash
squat
squeak
squeeze
squid
squirrel
squirt
stab
stability
stabilize
stable
stack
stadium
stage
stagecoach
stagger
staggering
stagnant
stain
stained
stainless
stair
staircase
stairs
stairway
stake
stale
stalk
stall
stamina
stammer
stamp
stand
standard
standardize
standardized
standards
standing
standpoint
stanza
staple
starch
stardom
stare
starfish
stark
start
starter
starting
startle
startling
starvation
starve
stash
state
stately
statement
states
statesman
static
station
stationary
stationery
stations
statistical
statistics
statue
stature
status
statute
stay
steadfast
steadily
steady
steak
steal
steam
steamer
steel
steep
steer
steering
stellar
stem
step
steps
stereo
stereophotograph
stereotype
stereotyped
sterile
sterilize
sterling
stern
stew
steward
stewardess
stick
stickpin
sticky
stiff
stiffen
stiffness
stifle
still
stillness
stilt
stimulant
stimulate
stimulation
stimuli
stimulus
sting
stingy
stipend
stipulate
stipulation
stir
stitch
stock
stockholder
stocking

**batch-33** （300 词）

stocky
stodgy
stomach
stomachache
stone
stonemason
stones
stony
stool
stoop
stop
stopwatch
storage
store
storehouse
stores
storey
storm
stormy
story
stout
stove
straight
straighten
straightforward
strain
strait
strand
strange
stranger
strangler
strap
strata
strategic
strategy
stratum
straw
strawberry
stray
streak
stream
streamline
street
strength
strengthen
strenuous
strenuously
stress
stressful
stretch
strict
strictly
stride
strife
strike
striking
strikingly
string
stringent
strings
strip
stripe
strive
stroke
stroll
strong
stronger
strongly
structural
structure
struggle
stub
stubborn
stubbornness
student
studies
studio
study
stuff
stuffy
stumble
stun
stunning
stunt
stupid
sturdy
style
styles
stylized
subcommittee
subdiscipline
subdivide
subdivision
subduct
subdue
subjected
subjection
subjective
subjects
subjugation
sublimate
submarine
submerge
submerged
submission
submissive
submit
subordinate
subscribe
subscript
subscription
subsection
subsequent
subsequently
subside
subsidiary
subsidize
subsidy
subsist
subsistence
subspecies
substance
substantial
substantially
substantiate
substantive
substitute
subterranean
subtitle
subtitles
subtle
subtract
subtraction
subtractive
suburb
suburbanite
suburbanization
subversive
subvert
subway
succeed
success
successful
successfully
succession
successive
successor
succinct
succumb
such
suck
sudden
suddenly
sue
suffer
suffering
suffice
sufficiency
sufficient
sufficiently
suffrage
suffuse
sugar
suggest
suggestion
suggestions
suicide
suit
suitable
suitcase
suite
suited
sulfur
sulky
sullen
sully
sulphur
sultry
sum
summarize
summary
summer
summit
summon
sumptuous
sun
sunburn
sunburnt
sunday
sundial
sunflower
sunglasses
sunlight
sunlit
sunny
sunrise
sunset
sunshine
super
superb
supercontinent
superficial
superficially
superfluous
superheat
superintend
superintendent
superior
superiority
superman
supermarket
supernatural
supersede
supersonic
superstition
superstitious
superstructure
supervise
supervision
supervisor
supper
supplant
supple
supplement
supplementary
supplementation
supply
support
suppose
supposedly
supposition
suppress
supremacy
supreme
supremely
surcharge
surely
surface
surge
surgeon
surgery
surging
surmise
surmount
surname
surpass
surpassingly
surplus
surprise
surprising
surprisingly
surrender
surround
surrounding
surroundings
survey
survivability
survival
survive
survivor
susceptible
suspect
suspend
suspender
suspense
suspension
suspicion
suspicious
sustain
sustained
sustenance
swallow
swamp
swampy
swan
swap
swarm
sway
swear
sweat
sweater
sweep
sweeping
sweet
sweeten
sweetness
swell
swelling
swelter
swerve
swift
swiftness
swim
swimming
swing
swirl
swiss
switch
switzerland
sword

**batch-34** （300 词）

sydney
syllable
syllabus
symbiosis
symbiotic
symbol
symbolism
symbolize
symbology
symmetrical
symmetry
sympathetic
sympathize
sympathy
symphony
symposium
symptom
synchronize
synchronous
syndicate
syndrome
synonym
synonymous
synopsis
synthesis
synthesize
synthesizer
synthetic
syrup
system
systematic
systematical
systematically
systematize
systems
t-shirt
table
tableland
tables
tablet
tablets
tableware
taboo
tabulate
tacit
tack
tackle
tact
tactic
tactics
tactile
tadpole
tag
tail
tailor
taint
take
tale
talent
talented
talk
tall
tally
tame
tamper
tan
tangible
tangle
tank
tanker
tantalize
tap
tape
taper
tapering
tapestry
tapeworm
tar
tardiness
tardy
target
tariff
tarnish
task
taste
tasteless
tasty
taunt
tavern
tax
taxation
taxi
taxicab
tea
teach
teacher
teaching
team
teams
teamwork
teapot
tease
technical
technician
technique
techniques
technology
tectonics
tedious
tedium
teem
teenager
teens
teeth
telecommuter
telegram
telegraph
telephone
telescope
televise
television
telex
tell
telling
temper
temperament
temperamental
temperance
temperate
temperature
temple
temples
tempo
temporal
temporarily
temporary
temporize
tempt
temptation
tempting
ten
tenable
tenacious
tenancy
tenant
tend
tendency
tender
tenderness
tenement
tennis
tense
tensile
tension
tent
tentacle
tentative
tenth
tenuous
tepid
term
terminal
terminate
termination
terminology
terminus
termite
terms
terrace
terrain
terrestrial
terrible
terribly
terrific
terrify
terrifying
territorial
territory
terror
terrorist
terse
tertiary
test
testify
testimony
text
textbook
textile
texture
textured
than
thank
thankful
thanksgiving
that
thatch
thaw
the
theater
theatre
theft
their
theirs
theist
them
theme
themselves
then
theological
theorem
theoretical
theory
therapeutic
therapist
therapy
there
thereafter
thereby
therefore
therein
thereof
thermal
thermodynamics
thermometer
thermos
thesaurus
these
thesis
they
thick
thicken
thickness
thief
thigh
thin
thing
think
thinking
third
thirdly
thirst
thirsty
thirteen
thirty
this
thorn
thorny
thorough
thoroughly
those
though
thought
thoughtful
thoughtless
thoughts
thousand
thousand-fold
thousandfold
thrall
thrash
thread
threadlike
threat
threaten
threateningly
threats
three
three-dimensional
thresh
threshold
thrift
thriftless
thrifty
thrill
thriller
thrive
throat
throne
throng
throttle
through
throughout
throw
thrust
thumb
thump
thunder
thunderstorm
thursday
thus
thwart
tibet
tick
ticket
tickets
tickle
tide
tidy
tie
tiger

**batch-35** （300 词）

tight
tighten
tightly
tile
tiles
till
tilt
timber
time
time-consuming
timely
timetable
timid
timidity
tin
tinge
tingle
tinplate
tint
tiny
tip
tipple
tire
tired
tiresome
tissue
titanic
title
to
toad
toast
tobacco
today
toddle
toe
toed
together
toil
toilet
token
tokyo
tolerable
tolerance
tolerant
tolerate
toll
tomato
tomb
tomorrow
ton
tone
tones
tongue
tonic
tonight
too
tool
tools
tooth
toothache
toothbrush
toothed
toothpaste
top
topic
topics
topographical
topography
topsoil
torch
torment
tornado
torpedo
torpid
torpor
torque
torrent
torrential
tortoise
tortuous
torture
toss
total
totality
totally
touch
touchable
touchdown
touched
touching
touchy
tough
touring
tourism
tourist
tourists
tournament
tours
tow
toward
towards
towel
tower
towering
town
toxic
toy
toys
trace
track
tract
tractable
traction
tractor
trade
trademark
trader
tradesman
tradition
traditional
traditionally
traduce
traffic
tragedy
tragic
trail
train
trainer
training
trainload
trains
trait
traitor
tram
tramp
trample
tranquil
tranquility
transact
transaction
transcend
transcendent
transcendental
transcontinental
transcript
transfer
transfix
transform
transformation
transformer
transfuse
transgress
transient
transistor
transit
transition
transitory
translate
translation
translator
translucent
transmission
transmit
transmitter
transmute
transparent
transpire
transplant
transportation
transverse
trap
trapper
trash
trauma
travel
traveler
travelers
traveling
traverse
travesty
tray
treacherous
tread
treadmill
treason
treasure
treasurer
treat
treatise
treatment
treaty
treble
tree
trees
trek
tremble
tremendous
tremendously
tremor
trench
trend
trends
trepidation
trespass
trespasser
trial
triangle
triangular
tribal
tribe
tribulation
tributary
tribute
tributes
trick
trickle
trifle
trifling
trigger
trillion
trilogy
trim
trinity
trip
triple
triumph
triumphant
trivial
trolley
troop
tropic
tropical
tropics
trot
trouble
troublesome
troubling
trough
troupe
trousers
trove
truant
truce
truck
trudge
true
truly
trumpet
trumpeter
trunk
trust
trustworthy
truth
try
trying
tub
tube
tuberculosis
tuck
tuesday
tug
tuition
tulip
tumble
tumid
tumour
tumult
tuna
tundra
tune
tunnel
tunnels
turbine
turbulence
turbulent
turf
turkey
turmoil
turn
turning
turnip
turnover
turnpike
turquoise
turtle
tutor
tutorial
tv
tweezers
twelfth
twelve
twentieth
twenty
twice
twig
twilight
twin
twine
twinkle
twist

**batch-36** （300 词）

two
tycoon
type
types
typewriter
typhoon
typical
typify
typist
tyrannical
tyranny
tyrant
tyre
ugly
ultimate
ultimately
ultimatum
ultrasonic
ultrasonics
ultraviolet
umbrella
unable
unadorned
unaided
unanimity
unanimous
unavoidable
unbearable
unbecoming
unbelievable
unbiased
unblemished
unbridgeable
unbridled
unbroken
uncanny
uncertain
uncharted
uncle
uncomfortable
unconditional
unconscious
unconventional
unconvincing
uncouth
uncover
undaunted
under
underdeveloped
underestimate
undergo
undergraduate
underground
underlie
underline
underlying
undermine
underneath
underscore
understand
understanding
undertake
undertaking
underwater
underwear
underwrite
undeserved
undesirable
undifferentiated
undistorted
undisturbed
undivided
undo
undoubtedly
undue
unearth
uneasy
unemployed
unemployment
uneven
unevenly
unexpected
unexplored
unfair
unfavorable
unfertilized
unfit
unfold
unfortunate
unfortunately
ungainly
unhappy
unhealthy
uniform
uniformity
uniformly
unify
unilateral
unimaginable
unimportant
uninhabited
union
unique
uniqueness
unit
unite
united
unity
universal
universally
universe
universities
university
unjust
unkind
unknown
unless
unlike
unlikely
unlimited
unload
unlock
unlucky
unmarried
unmatched
unnecessary
unobstructed
unorthodox
unpack
unpaid
unpalatable
unparalleled
unpleasant
unprecedented
unpredictable
unpromising
unquestionably
unquestioning
unravel
unreasonable
unreliable
unrest
unrestrained
unrestricted
unruly
unsafe
unsatisfactory
unscrupulous
unscrupulously
unseasonably
unseemly
unselfish
unsocial
unsophisticated
unspoiled
unstable
unsubstantiated
unsuccessful
unsuitable
untamed
untapped
untie
until
untold
untouched
untrue
unusual
unusually
unveil
unwieldy
unwilling
up
up-to-date
upbraid
update
upgrade
upheaval
uphold
upkeep
upland
upon
upper
upright
uprising
uproar
uproot
upscale
upside-down
upstairs
uptodate
upward
upwards
uranium
urban
urbane
urbanism
urbanite
urbanization
urbanize
urchin
urge
urgency
urgent
us
usage
used
useful
useless
user
usher
usual
usually
utensil
utensils
utilitarian
utility
utilization
utilize
utmost
utopian
utter
utterance
utterly
vacancies
vacancy
vacant
vacate
vacation
vaccinate
vaccine
vacillation
vacuum
vague
vain
valiant
valid
validate
validity
valley
valor
valuable
valuation
value
valve
van
vanilla
vanish
vanity
vanquish
vantage
vapor
vaporization
vaporize
vapour
variability
variable
variance
variant
variation
varied
variety
various
varnish
vary
vase
vast
vastness
vault
vaulted
vcd
veal
vector
veer
vegetable
vegetarian
vegetation
vehement
vehicle
veil
vein
veining
velocity
velvet
venerable
venerate
veneration
vengeance
venom
venomous
vent
ventilate
ventilation
venture
venturesome
venue
venus
veracity
verb
verbal
verdict

**batch-37** （300 词）

verge
verify
versatile
verse
versed
version
versus
vertebrate
vertical
vertigo
very
vessel
vest
vestige
veteran
veterinarian
veto
vex
via
viability
viable
vibrant
vibrate
vibration
vice
vicinity
vicious
victim
victor
victorious
victory
video
videocassette
videophone
videos
videotape
vie
view
viewer
viewpoint
vigilance
vigilant
vigor
vigorous
vigour
villa
village
villager
vindicate
vine
vinegar
violate
violation
violence
violent
violently
violet
violin
violinist
viral
virgin
virtual
virtually
virtue
virtuosity
virtuous
virus
visa
visas
viscosity
viscous
visibility
visible
vision
visit
visitor
visitors
vista
visual
visualize
vital
vitalism
vitalist
vitality
vitally
vitamin
vitamine
vivacity
vivid
vividly
vocabulary
vocal
vocation
vocational
vogue
voice
void
volatile
volcanic
volcano
volleyball
volt
voltage
volume
voluntary
volunteer
volunteers
vomit
voracious
vote
voter
voucher
vow
vowel
voyage
vulgar
vulgarity
vulnerable
wade
wag
wage
wager
waggon
wagon
wail
waist
wait
waiter
waitress
waive
wake
waken
walk
walking
walkman
walkout
wall
wallet
walls
walnut
wan
wand
wander
wane
want
ward
warden
wardrobe
ware
warehouse
warfare
warm
warming
warmth
warn
warning
warp
warrant
warrantable
warranty
warrior
wary
wash
washing
washroom
wasp
waste
wasteful
watch
watchdog
watchful
water-clock
water-proof
water-skiing
watercourse
waterfall
watermelon
waterproof
watertight
watery
watt
wave
wavelength
waver
wavy
wax
waxy
way
wayside
we
weak
weaken
weakness
wealth
wealthy
weapon
wear
weariness
weary
weather
weathering
weatherman
weave
weaver
weaverbird
web
website
wed
wedding
wedge
wedge-shaped
wednesday
weed
weeds
week
weekday
weekdays
weekend
weekends
weekly
weep
weigh
weight
weird
welcome
weld
welfare
well
well-being
well-known
west
western
westerner
westward
westwards
wet
wetland
whale
whales
wharf
what
whatever
whatsoever
wheat
wheedle
wheel
wheels
when
whenever
where
whereas
whereby
wherever
whether
which
whichever
while
whilst
whim
whip
whir
whirl
whisker
whisky
whisper
whistle
whit
white
whitewash
whittle
who
whoever
whole
wholesale
wholesaler
wholesome
wholly
whom
whose
why
wicked
wide
widely
widen
widespread
widow
width
wield
wife
wild
wilderness
wildlife
wilful
will
willing
willingly
willingness
willow
win
windbreaker

**batch-38** （151 词）

winding
windmill
window
windswept
windy
wine
wing
wingspan
wink
winner
winter
wipe
wire
wireless
wisdom
wise
wish
wispy
wistful
wit
witch
with
withdraw
withdrawal
wither
withhold
within
without
withstand
witness
witty
woe
wolf
wollongong
woman
wonder
wonderful
woo
wood
wooden
woodpecker
woods
wool
woolen
woollen
woolly
word
wording
words
work
workday
workforce
working
workload
workman
workmate
workpiece
workplace
works
workshop
workshops
world
world-wide
worldly
worldwide
worm
worn
worried
worry
worse
worship
worst
worth
worthless
worthwhile
worthy
would
wounded
wrangler
wrap
wrath
wreath
wreathe
wreck
wreckage
wren
wrench
wrestle
wrestling
wretched
wright
wring
wrinkle
wrist
wristwatch
write
writer
writing
wrong
wrought
wry
x-ray
xerox
yacht
yard
yardstick
yarn
yawn
year
yearly
yearn
yeast
yell
yellow
yelp
yen
yes
yesterday
yet
yield
yielding
yoga
yoghurt
yoke
yolk
york
you
young
youngster
your
yours
yourself
yourselves
youth
youthful
yummy
zeal
zealot
zealous
zebra
zenith
zero
zest
zigzag
zinc
zip
zipper
zone
zoo
zoology
zoom
```

---

## 5. 交付前自查清单（**每交一批都过一遍**）

我没有校验脚本可用，所以请你自己过一遍：

- [ ] **本批行数 = 300**（batch-38 是 151），且与 §4 该批词表逐词一致
- [ ] 没有漏词、没有多词、没有重复词
- [ ] **每行恰好 3 列**，列间是 **Tab**（不是空格）
- [ ] 每行第一个是**词表里的原词**（拼写一致，包括连字符和空格）
- [ ] 英音、美音都**以 `/` 开头、`/` 结尾**
- [ ] 英音里**没有** `ɚ` `ɝ`
- [ ] 美音里**没有** `əʊ` `ɒ` `ɜː`（应为 `oʊ` `ɑː`/`ɔː` `ɝ`）
- [ ] **全文没有 `ɡ`**（只有普通 `g`）
- [ ] **没有音节点 `.`**、**没有 `͡`**、**没有 `[]`**
- [ ] 美音音节末**没有裸 `r`**（应为 `ɚ`/`ɝ`），例：`/ˈrɛkɚd/` 不是 `/ˈrɛkɔːrd/`
- [ ] 英音元音用 `e`，美音对应位用 `ɛ`（R2）
- [ ] 每个涉及 R6 的词都按 §1.3 核对过英美词典；例外表未列出该词不代表可以跳过核对。新确认的 `/ɔː/`、BATH/TRAP 或其他 `ɑː`→`æ` 词要补入 §2.6 对应词表
- [ ] BATH / TRAP 归类有词典依据，派生词沿用已确认的词根分类
- [ ] 复合词：空格词 IPA 内有空格；连字符词 IPA 内无空格
- [ ] `TODO` 词单独在最后列出

### 5.1 质量自评（交批次时一并给我）

除了格式，还要自查内容。对这一批如实回答：

| 自查项 | 你的回答 |
|---|---|
| 这一批里，有几个词是你**查了资料**才写的？ | ___ 个 |
| 有几个词你**完全靠自己知识**写的？ | ___ 个 |
| 有没有哪个词你**写的时候没多想**（套了模板/抄了前面的）？ | 有的话列出；没有就写「无」 |
| 有没有哪个词你**写完就不太确定**？ | 有的话列出（在 §6 一并写） |
| 这一批的英美音**有没有整类错误**（比如整批 e/ɛ 没转、整批 r 没儿化）？ | 有的话说明并重做 |

> 最后一行是我最关心的。**整类错误比个别错词更致命** —— 300 个词整批写错一个规则，
> 我要全量返工；错 5 个词，我改 5 个就行。交之前务必回头扫一遍同类项。

---

## 6. 交回给我时附带这些信息

**每交一批，附一次**（不要攒到最后）：

```
批次：batch-XX
词数：300 / 300（与该批词表逐词一致，缺 0 / 多 0 / 重复 0）
TODO 词：<列表，没有就写「无」>
我拿不准的词（不影响格式，但想请你复核）：<词 + 我写的英音/美音 + 为什么拿不准>
词性异读词：<词 + pos + 另一读音>
质量自评（§5.1）：<查了几个 / 完全自写几个 / 有没有套模板 / 有没有整类错误>
```

> **词性异读词**举例：`record`（名词 /ˈrekɔːd/ vs 动词 /rɪˈkɔːd/）、`read`、`use`、`live`、`wind`、`tear`、`desert`、`produce`、`object`、`minute`、`content`、`present`、`import`、`export`、`refuse`、`progress`、`subject`、`project`、`digest`、`escort`、`expert`、`permit`、`insert`、`increase`、`separate`、`alternate`、`attribute`、`conduct`、`construct`、`associate`、`conflict`、`contest`、`address`、`deposit`、`bow`、`lead`、`close`、`wound`、`sow`、`second`、`file`、`hand`、`march`、`exit`、`entrance`、`compress`、`decline`、`descend`、`repress`、`resign`、`contract`、`convict`、`delegate`、`graduate`、`absent`、`advocate`、`aggregate`、`ally`、`buffet`、`complement`、`compound`、`contrast`、`converse`、`deliberate`、`duplicate`、`estimate`、`excess`、`impact`、`imprint`、`incense`、`incline`、`index`、`insult`、`perfect`、`protest`、`rebel`、`recess`、`resume`、`row`、`survey`、`torment`、`transfer`、`update`、`process`、`inventory`、`inverse`、`invoice`、`invoke`、`isolate`、`layoff`、`locomotive`、`imports`、`implement`

> 上面这个清单只是**提醒你去找**，**不代表这些词一定都要交** —— 只交你**确实注意到**读音随词性变化、且两种读音差别明显的词就行。层 2（次要读音）由我统一维护，你不用写进 TSV。

### 6.1 全部做完后，额外给我一份总汇报

```
已交付批次：batch-23 ~ batch-38（16 批）
总行数：4651
累计 TODO 词：<总数 + 清单>
累计拿不准的词：<总数 + 清单>
累计词性异读词：<清单>
你一路上固定下来的判定（供我核对一致性）：
  - ɒ→ɔː 的词：<你实际判定的列表>
  - BATH 类词：<你实际判定的列表>
  - 其他特殊裁定：<说明>
```

> 最后一段很有价值：能让我知道你的口径跟我已完成的 6,802 词是否一致，
> 差异大的地方我会统一拉平 —— **提前知道比事后返工省事得多**。

---

## 7. 我拿到你的产出后做什么

1. 把你的 TSV 拆进 `batches/batch-XX.tsv`
2. 跑校验器（格式 / 音素级 / 重复 / 覆盖），错误清零
3. 跑 e→ɛ 批量校正、`ɡ` 批量替换、尾辅音扫描
4. 入库 `pronunciation` 表 + 自动备份 + 7 项验证
5. **跨批一致性裁定**：把你的产出跟已完成的 6,802 词、跟 RULINGS 逐条对齐，差异由我重新裁定（这是必然发生的 —— 不同词典的写法会有出入）
6. 跟 44,258 条语料做**事后比对**，只报差异，差异由我重新裁定
7. 补全层 2 词性变体
8. 改前端：按词性分标签展示全部读音

所以你**只管按格式把音标写对**，一致性我来兜。

---

## 8. 绝对不要做的事

1. ❌ 输出 TSV 之外的任何内容混进数据块（说明、注释、空行、编号）
2. ❌ 用 Markdown 代码围栏包裹数据块
3. ❌ 用空格代替 Tab 分隔
4. ❌ 省略或改写词表里的词（拼写必须完全一致）
5. ❌ 写 `ɡ`（IPA 专用 g）—— 一律用 `g`
6. ❌ 英音里写 `ɚ` `ɝ`，或美音里写 `əʊ` `ɒ` `ɜː`
7. ❌ 直接粘贴剑桥/牛津的音标而不做 §2 的转换
8. ❌ 硬编不确定的词（写 TODO）
9. ❌ 批量套模板（同一前缀 ≠ 同一读音；`-tion` `-ment` `-able` `-ive` `-ous` 各有变化）
10. ❌ 删改敏感词条（`fagot` 等）—— 原样保留
