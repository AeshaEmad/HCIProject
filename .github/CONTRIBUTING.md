# Branches & Pull Requests — Campus Flow

## الفروع (Branches)

- `main`: الفرع الرئيسي **محمي**. ممنوع الـ push المباشر عليه.
- لكل مهمة اعمل فرع خاص بك من `main`:

```
feature/<name>      ← ميزة جديدة (مثال: feature/aesha-setup)
fix/<name>          ← إصلاح bug
docs/<name>         ← توثيق
```

- حدّث فرعك باستمرار: `git fetch origin && git rebase origin/main`.
- احذف الفرع بعد ما الـ PR يتدمج.

## قواعد Pull Request

1. الـ PR لازم يكون له标题 ووصف واضحين (استخدم `.github/pull_request_template.md`).
2. لازم يمرّ **مراجعة من عضو واحد على الأقل** قبل الدمج.
3. لازم تتجح الفحوصات قبل الدمج:
   ```bash
   npm run lint
   npm run build
   ```
4. الـ PR لازم يبقى صغير وموضوع واحد (feature واحدة لكل PR).
5. ممنوع دمج PR فيه conflicts أو ملفات `.env` / `node_modules` / `dist`.
6. الدمج يكون عبر **Squash and merge** للحفاظ على تاريخ `main` نظيف.

> ملاحظة: حماية فرع `main` وعدد المراجعين بتتضبط من
> `GitHub → Settings → Branches → Branch protection rules`، مش من ملفات الريبو.
