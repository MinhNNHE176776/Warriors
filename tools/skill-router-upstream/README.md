<p align="center">
  <img src="assets/banner.svg" alt="skill-router: nhắc AI chọn đúng skill, hiện skill đang dùng trên status line" width="100%">
</p>

<p align="center">
  <img alt="Claude Code plugin" src="https://img.shields.io/badge/Claude_Code-plugin-ea580c?style=flat-square">
  <img alt="Hooks" src="https://img.shields.io/badge/hooks-UserPromptSubmit_%7C_PostToolUse-d97706?style=flat-square">
  <img alt="Node.js" src="https://img.shields.io/badge/node-no_dependencies-339933?style=flat-square&logo=nodedotjs&logoColor=white">
  <img alt="Version" src="https://img.shields.io/badge/version-1.0.0-7c3aed?style=flat-square">
</p>

<p align="center">
  <b>Có cả trăm skill mà AI vẫn quên dùng?</b><br>
  skill-router nhắc AI dò skill ở <i>mọi</i> lượt, cho bạn biết lượt này dùng skill nào,<br>và nói thẳng khi nó đã bỏ lỡ một skill tốt hơn.
</p>

---

## ✨ Bạn nhận được gì

| | Ở đâu | Trông như thế nào |
|---|---|---|
| 🔧 | **Dòng đầu câu trả lời**, chỉ khi có dùng skill/MCP | **🔧 Dùng: `browser-automation`**: lái Chrome qua OpenCLI |
| 💡 | **Dòng cuối**, chỉ khi bỏ lỡ skill tốt hơn | **💡 Lần sau: gõ `/browser-automation`**: lý do ngắn |
| 📟 | **Status line**, ẩn khi lượt đó không dùng skill nào | `🔧 Skill browser-automation · agent-reach` |
| 🗺️ | **Route riêng** (tùy chọn) trong `~/.claude/skill-routes.md` | `- Bug hoặc "bị lỗi/giật" → diagnosing-bugs` |

Status line bắt được cả 4 cách dùng skill: tool `Skill`, đọc file `SKILL.md`, gọi tool MCP, và lệnh `/skill` bạn tự gõ.

## ⚙️ Cách nó chạy

```mermaid
sequenceDiagram
    autonumber
    actor U as Bạn
    participant CC as Claude Code
    participant R as skill-reminder.js
    participant T as skill-tracker.js
    participant S as statusline.js
    participant F as state/skills-SESSION.txt

    U->>CC: gõ yêu cầu
    CC->>R: UserPromptSubmit
    R->>F: xoá danh sách lượt trước (+ ghi /skill nếu bạn gõ)
    R-->>CC: chèn luật routing + route riêng của bạn
    CC->>CC: AI dò skill và gọi Skill / Read SKILL.md / mcp__*
    CC->>T: PostToolUse (Skill | Read | mcp__.*)
    T->>F: thêm tên skill / MCP
    CC->>S: vẽ status line
    S->>F: đọc danh sách
    S-->>U: 🔧 Skill browser-automation · …
```

- **Không cần thư viện ngoài:** chỉ cần `node` trong PATH.
- **Không đụng tới status line cũ:** dòng `🔧 Skill` hiện trước, rồi tới status line bạn đang dùng.
- **Hỗ trợ `CLAUDE_CONFIG_DIR`:** account dùng thư mục cấu hình riêng vẫn chạy đúng.

## 🚀 Cài đặt

```bash
gh auth login && gh auth setup-git        # repo private: đăng nhập GitHub trước
```

Trong Claude Code:

```
/plugin marketplace add duckop102/skill-router
/plugin install skill-router@skill-router
```

Mở phiên mới rồi chạy **`/skill-router:setup`**. Lệnh này:
1. Chép `statusline.js` ra một đường dẫn cố định và gắn vào `statusLine` trong `settings.json`, giữ nguyên lệnh cũ.
2. Tuỳ bạn chọn: tạo `skill-routes.md` từ [`skill-routes.example.md`](skill-routes.example.md), chỉ giữ những dòng hợp với skill trên account đó.

<details>
<summary><b>Cập nhật · cài offline · gỡ</b></summary>

**Cập nhật bản mới**
```
/plugin marketplace update skill-router
```

**Cài offline:** chép cả thư mục sang máy kia, rồi chạy
```
/plugin marketplace add <đường dẫn thư mục>
/plugin install skill-router@skill-router
```

**Gỡ**
```
/plugin uninstall skill-router@skill-router
```
Sau đó xoá `skill-router-statusline.js` khỏi lệnh `statusLine` trong `settings.json`, chỉ giữ lại lệnh status line cũ nằm trong ngoặc kép.
</details>

## 🗺️ Route riêng: dạy router "luật nhà"

`~/.claude/skill-routes.md` được chèn vào **mọi** lượt, nên hãy giữ thật ngắn. Ví dụ:

```markdown
- Roblox / Luau / game request → `gamedev:router`
- Bug hoặc "bị lỗi/giật" → `diagnosing-bugs`
- Google Docs/Sheets output → `google-workspace`; doc để chia sẻ → `docs`
- Tự động hoá trình duyệt → `browser-automation`
```

## 🧩 Trong repo có gì

```
skill-router/
├── .claude-plugin/        plugin.json + marketplace.json (cài thẳng từ GitHub)
├── hooks/hooks.json       đăng ký UserPromptSubmit + PostToolUse
├── scripts/
│   ├── skill-reminder.js  chèn luật routing, reset danh sách mỗi lượt
│   ├── skill-tracker.js   ghi skill/MCP đã dùng
│   └── statusline.js      vẽ dòng 🔧 Skill, gộp được với status line cũ
├── skills/setup/          /skill-router:setup
└── skill-routes.example.md
```

## ⚠️ Lưu ý

> [!WARNING]
> Nếu account đã có hook tự viết làm cùng việc (`hooks/skill-reminder.js`, `hooks/skill-tracker.js` trong `settings.json`), hãy gỡ chúng trước, nếu không AI sẽ bị nhắc hai lần.

> [!TIP]
> Có skill mới? Thêm một dòng vào `skill-routes.md`. Không cần sửa plugin.

Xem [`CHANGELOG.md`](CHANGELOG.md) để biết lịch sử thay đổi.
