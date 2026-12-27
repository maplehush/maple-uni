# maple-uni 文档站部署

目标地址：`https://static.maplehush.cn/ui/uni/`。main 分支相关路径推送和默认手动触发仅执行文档检查与构建；只有手动触发并勾选 `deploy` 才连接服务器发布。当前只准备项目文件，不操作服务器、不上传密钥、不触发线上发布。

## 文件

| 文件                                | 用途                                           |
| ----------------------------------- | ---------------------------------------------- |
| `.github/workflows/deploy-docs.yml` | 安装两套锁文件依赖，体检、类型检查、构建并发布 |
| `nginx/maple-uni.conf`              | 放入既有 HTTPS server 的 `/ui/uni/` 路由片段   |
| `nginx/gzip.conf`                   | 站点尚未配置 gzip 时，在 server 层引入一次     |
| `deploy.sh`                         | CI 端 SSH/rsync 发布，退出时删除临时私钥       |
| `remote-release.sh`                 | 服务端版本准备、哈希资源兼容、原子切换和清理   |
| `rollback.sh`                       | 在服务器上回滚到保留版本                       |
| `smoke-check.sh`                    | 发布后的入口、无后缀路由、图标和 404 检查      |

## 上线前手动准备

服务器需要 Linux、Bash、OpenSSH 服务、rsync、GNU coreutils。CI 使用 Ubuntu、Node.js 20、根 packageManager 指定的 pnpm 9.15.0。文档依赖属于独立 pnpm workspace，因此根目录和 docs/ 分别安装，缓存也同时跟踪两份 lockfile。

1. 将下例中的 `deploy` 替换为真实发布用户及用户组，仅赋予目标版本目录和软链父目录写权限。不要递归修改整个 `/ui/`，避免改变 `/ui/weapp/` 的文件归属。

```bash
sudo install -d -o deploy -g deploy /var/www/releases/maple-uni-docs
sudo install -d -o deploy -g deploy /var/www/static.maplehush.cn/ui
```

2. 如果 `/var/www/static.maplehush.cn/ui/uni` 已经是实体文件/目录，先人工备份、迁移。脚本会拒绝覆盖实体路径，不会自动删除它。

3. 将部署公钥写入发布用户的 `~/.ssh/authorized_keys`。私钥只配置到 GitHub Secrets，不写进仓库。

| GitHub Actions Secret     | 用途                                                        |
| ------------------------- | ----------------------------------------------------------- |
| `DOCS_DEPLOY_HOST`        | 主机名或 IPv4 地址，不带协议                                |
| `DOCS_DEPLOY_PORT`        | SSH 端口，留空默认 22                                       |
| `DOCS_DEPLOY_USER`        | 发布用户名                                                  |
| `DOCS_DEPLOY_SSH_KEY`     | 专用部署私钥                                                |
| `DOCS_DEPLOY_KNOWN_HOSTS` | 可选，已核验的 SSH known_hosts 内容；配置后启用严格主机校验 |

Secrets 配置入口与权限见 [GitHub 官方说明](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets)。未提供 known_hosts 时沿用实施文档的 `accept-new` 首次信任方式；提供时使用已有主机记录。主机身份应从服务器管理渠道核对。

4. 在既有 `static.maplehush.cn` 的 HTTPS `server { ... }` 中引入 Nginx 片段，例如先将文件复制到 `/etc/nginx/snippets/`，然后追加：

```nginx
include /etc/nginx/snippets/maple-uni.conf;
# 仅在原站点还没有 gzip 配置时引入：
include /etc/nginx/snippets/maple-uni-gzip.conf;
```

`maple-uni-gzip.conf` 对应本目录的 `nginx/gzip.conf`。保留现有域名、证书、TLS 和 `/ui/weapp/` 配置。片段使用 root 拼接完整 URI，不替换整个站点配置。若站点已有公共 add_header 配置，按现有规则将公共头 include 到新 location 中；[Nginx 的 add_header 继承规则](https://nginx.org/en/docs/http/ngx_http_headers_module.html#add_header)在子级新增响应头时需要注意。

5. 由你在服务器手动执行配置校验与重载：

```bash
sudo nginx -t && sudo systemctl reload nginx
```

确认 Nginx、目录和 Secrets 均已就绪后，在 Actions 中手动运行工作流并勾选 `deploy`。推送 main 不会发布，手动运行时该选项默认关闭。缺少必要 Secrets 时，发布脚本会在 SSH 连接前报错。此仓库配置不会自动安装或修改服务器 Nginx。

## 发布流程与缓存

工作流在 `docs/**`、组件源码、注册表、两套 workspace/lockfile、根 package.json、部署文件变化时触发。构建路径固定 `DOCS_BASE=/ui/uni/`，favicon 显式带 base，并补充 theme-color。

发布过程：创建独立版本目录 → rsync 新构建 → 为保留版本的旧页面补齐哈希资源 → `ln -s` + Linux `mv -Tf` 原子切换 → HTTP 冒烟检查 → 保留当前、上一个活动版本及最新历史版本，总计最多 5 个完成版本。

- 根页面和无后缀 HTML 路由使用 `no-cache`；不存在路由保持 404 并展示 VitePress 404 页面。
- 哈希资源强缓存 1 年，普通媒体缓存 7 天。404 不添加长期缓存头，避免缓存不存在的资源。
- 哈希资源清单与完成标记保存在 releases 目录下的隐藏元数据目录，位于站点软链之外。只复制各保留构建自己的资源，不递归累积所有历史构建的资源。
- 保留版本的旧页面仍可请求旧 JS/CSS。跨越保留窗口的更老页面可能需要刷新；原子切换避免访问到半上传目录，不保证无限期兼容旧页面。
- 构建失败、上传失败或切换前校验失败不改变当前软链。上线后的 HTTP 冒烟失败会使任务失败并保留历史，不会自动回滚；可用下方命令回滚。
- 自动清理只处理符合版本命名且有完成标记的版本，不删除其他目录或符号链接。中断上传留下的未完成版本应由管理员核对后手动删除。
- 激活、回滚与清理使用 `.deploy-lock` 防止相互覆盖。进程被强行终止后，如残留锁目录，先确认没有发布进程，再人工移除锁。

## 回滚

先查看保留的版本。不要在 CI 正在发布时操作回滚。

```bash
ls -1dt /var/www/releases/maple-uni-docs/*/
```

把 `remote-release.sh` 与 `rollback.sh` 放在服务器同一目录，使用实际保留版本 ID：

```bash
bash rollback.sh 20260101000000-abcdef0-123-1
```

回滚同样使用原子软链替换，并补齐保留版本的哈希资源；不重启 Nginx，也不执行历史清理。不要直接修改发布目录的 HTML。

## 验收

```bash
bash deploy/docs/smoke-check.sh https://static.maplehush.cn/ui/uni/
curl -I https://static.maplehush.cn/ui/uni
curl -I https://static.maplehush.cn/ui/uni/components/button
curl -I https://static.maplehush.cn/ui/uni/not-exists
# 将 ASSET_PATH 替换为本次构建真实的 /ui/uni/assets/... 文件地址：
curl -I "https://static.maplehush.cn${ASSET_PATH}"
```

预期：无斜杠入口 301；首页与 cleanUrls 路由 200、Cache-Control 为 no-cache；哈希文件包含 public/max-age=31536000/immutable；不存在路由 404；`/ui/weapp/` 的原有路由和内容保持正常。Nginx 语义以[官方 location / try_files / error_page 说明](https://nginx.org/en/docs/http/ngx_http_core_module.html)为准。
