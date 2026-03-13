# AI Short Video Generator & Auto Scheduler — Complete SaaS Blueprint

> **Codename: Taizo VideoAI** | Target Launch: 2026
> A fusion of **OpusClip × CapCut × Hootsuite** — AI-native, API-first, built for scale.

---

## 1. Product Features

### Core AI Features

| Feature | Description |
|---|---|
| **Text → Short Video** | User provides a prompt, blog, tweet, or URL. AI generates a complete short-form video (9:16, 1:1, 16:9). |
| **Script → AI Voiceover** | AI generates natural voiceover from scripts using cloned or preset voices (multi-language). |
| **AI Avatar / Talking Head** | AI-generated realistic avatar delivers scripts on camera. Preset & custom avatar support. |
| **AI Subtitles & Captions** | Auto-generated, stylized captions (word-by-word highlight, emoji, animated). |
| **Auto B-Roll Generation** | AI selects or generates contextually relevant B-roll clips from internal stock + AI generation. |
| **AI Background Music** | Mood-aware music selection and AI-composed royalty-free tracks. |
| **AI Video Styles / Templates** | Pre-built cinematic templates (TikTok trending, corporate, meme, motivational, etc.). |
| **AI Hook Generator** | Generates scroll-stopping opening hooks optimized per platform. |
| **AI Hashtag Generator** | Platform-specific trending + niche hashtag suggestions with virality scoring. |

### Automation Features

| Feature | Description |
|---|---|
| **Auto Post Scheduler** | Time-slot optimization per platform. Queue-based or calendar-based scheduling. |
| **Multi-Platform Publishing** | One-click publish to TikTok, Instagram Reels, YouTube Shorts, LinkedIn, X (Twitter), Facebook. |
| **Content Calendar** | Drag-and-drop calendar with status indicators (draft, scheduled, published, failed). |
| **Bulk Video Generation** | Upload CSV/spreadsheet of prompts → batch generate dozens of videos in parallel. |
| **Auto Content Repurposing** | Blog URL → AI extracts key points → generates multiple Reels/Shorts automatically. |

### Analytics

| Feature | Description |
|---|---|
| **Video Performance Tracking** | Views, likes, shares, comments, saves, watch-through rate per video. |
| **Engagement Analytics** | Audience demographics, peak times, engagement rate trends. |
| **Growth Insights** | AI-powered recommendations: "Post more at 7 PM", "Hook style X gets 3x views". |

### Collaboration

| Feature | Description |
|---|---|
| **Team Workspace** | Isolated workspaces with shared assets, projects, and billing. |
| **Approval Workflows** | Creator → Reviewer → Approver pipeline with comments and version history. |
| **Shared Media Library** | Centralized brand assets (logos, fonts, colors, music, B-roll). |

---

## 2. User Roles & Permissions

| Permission | Admin | Agency Manager | Creator | Team Member |
|---|:---:|:---:|:---:|:---:|
| Manage billing & subscription | ✅ | ✅ | ❌ | ❌ |
| Invite / remove members | ✅ | ✅ | ❌ | ❌ |
| Create workspaces | ✅ | ✅ | ❌ | ❌ |
| Connect social accounts | ✅ | ✅ | ✅ | ❌ |
| Generate videos | ✅ | ✅ | ✅ | ✅ |
| Publish / schedule | ✅ | ✅ | ✅ | ❌ |
| Approve content | ✅ | ✅ | ❌ | ❌ |
| View analytics | ✅ | ✅ | ✅ | 🔒 Own |
| Manage templates | ✅ | ✅ | ✅ | ❌ |
| Access shared media library | ✅ | ✅ | ✅ | ✅ |
| Delete projects / videos | ✅ | ✅ | 🔒 Own | ❌ |

**Role Descriptions:**
- **Admin** — Full platform control. Billing, users, settings, all workspaces.
- **Agency Manager** — Manages multiple client workspaces. Can delegate to creators.
- **Creator** — Generates, edits, schedules, and publishes content.
- **Team Member** — Can generate and edit videos but cannot publish or manage settings.

---

## 3. Database Schema (PostgreSQL)

```sql
-- ============================================================
-- USERS & AUTH
-- ============================================================
CREATE TABLE users (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email             VARCHAR(255) UNIQUE NOT NULL,
    password_hash     VARCHAR(255),       -- NULL for OAuth-only users
    full_name         VARCHAR(255) NOT NULL,
    avatar_url        TEXT,
    auth_provider     VARCHAR(50) DEFAULT 'email',  -- email | google | apple | facebook
    auth_provider_id  VARCHAR(255),
    email_verified    BOOLEAN DEFAULT FALSE,
    status            VARCHAR(20) DEFAULT 'active', -- active | suspended | deleted
    created_at        TIMESTAMPTZ DEFAULT NOW(),
    updated_at        TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- WORKSPACES & MEMBERSHIP
-- ============================================================
CREATE TABLE workspaces (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name              VARCHAR(255) NOT NULL,
    slug              VARCHAR(255) UNIQUE NOT NULL,
    owner_id          UUID NOT NULL REFERENCES users(id),
    logo_url          TEXT,
    plan_id           UUID REFERENCES subscription_plans(id),
    settings          JSONB DEFAULT '{}',
    created_at        TIMESTAMPTZ DEFAULT NOW(),
    updated_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE workspace_members (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id      UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    user_id           UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role              VARCHAR(30) NOT NULL DEFAULT 'member',  -- admin | agency_manager | creator | member
    invited_by        UUID REFERENCES users(id),
    joined_at         TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(workspace_id, user_id)
);

-- ============================================================
-- PROJECTS & VIDEOS
-- ============================================================
CREATE TABLE projects (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id      UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    name              VARCHAR(255) NOT NULL,
    description       TEXT,
    created_by        UUID NOT NULL REFERENCES users(id),
    status            VARCHAR(20) DEFAULT 'active',
    created_at        TIMESTAMPTZ DEFAULT NOW(),
    updated_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE scripts (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id        UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    created_by        UUID NOT NULL REFERENCES users(id),
    title             VARCHAR(255),
    content           TEXT NOT NULL,
    source_type       VARCHAR(30) DEFAULT 'manual', -- manual | ai_generated | blog_import | tweet
    source_url        TEXT,
    hook              TEXT,                          -- AI-generated hook line
    hashtags          TEXT[],
    tone              VARCHAR(50),                   -- professional | casual | funny | motivational
    language          VARCHAR(10) DEFAULT 'en',
    version           INT DEFAULT 1,
    created_at        TIMESTAMPTZ DEFAULT NOW(),
    updated_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE videos (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id        UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    script_id         UUID REFERENCES scripts(id),
    created_by        UUID NOT NULL REFERENCES users(id),
    title             VARCHAR(255),
    description       TEXT,
    status            VARCHAR(30) DEFAULT 'draft',  -- draft | generating | generated | reviewing | approved | published | failed
    video_url         TEXT,                          -- CDN URL of final rendered video
    thumbnail_url     TEXT,
    duration_seconds  DECIMAL(8,2),
    aspect_ratio      VARCHAR(10) DEFAULT '9:16',   -- 9:16 | 1:1 | 16:9
    resolution        VARCHAR(10) DEFAULT '1080p',
    style_template    VARCHAR(100),
    voiceover_url     TEXT,
    voiceover_voice   VARCHAR(100),
    music_track_url   TEXT,
    captions_srt_url  TEXT,
    render_job_id     VARCHAR(255),
    ai_credits_used   INT DEFAULT 0,
    metadata          JSONB DEFAULT '{}',
    created_at        TIMESTAMPTZ DEFAULT NOW(),
    updated_at        TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- MEDIA ASSETS
-- ============================================================
CREATE TABLE media_assets (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id      UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    uploaded_by       UUID NOT NULL REFERENCES users(id),
    file_name         VARCHAR(255) NOT NULL,
    file_url          TEXT NOT NULL,
    file_type         VARCHAR(30) NOT NULL,           -- image | video | audio | font | logo
    mime_type         VARCHAR(100),
    file_size_bytes   BIGINT,
    tags              TEXT[],
    is_brand_asset    BOOLEAN DEFAULT FALSE,
    created_at        TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- SOCIAL ACCOUNTS & SCHEDULING
-- ============================================================
CREATE TABLE social_accounts (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id      UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    user_id           UUID NOT NULL REFERENCES users(id),
    platform          VARCHAR(30) NOT NULL,           -- tiktok | instagram | youtube | linkedin | twitter | facebook
    platform_user_id  VARCHAR(255),
    access_token      TEXT,                            -- encrypted
    refresh_token     TEXT,                            -- encrypted
    token_expires_at  TIMESTAMPTZ,
    account_name      VARCHAR(255),
    account_avatar    TEXT,
    is_active         BOOLEAN DEFAULT TRUE,
    connected_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE schedules (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    video_id          UUID NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
    social_account_id UUID NOT NULL REFERENCES social_accounts(id) ON DELETE CASCADE,
    scheduled_at      TIMESTAMPTZ NOT NULL,
    published_at      TIMESTAMPTZ,
    status            VARCHAR(20) DEFAULT 'pending',  -- pending | publishing | published | failed | cancelled
    platform_post_id  VARCHAR(255),
    platform_post_url TEXT,
    error_message     TEXT,
    retry_count       INT DEFAULT 0,
    caption           TEXT,
    hashtags          TEXT[],
    created_at        TIMESTAMPTZ DEFAULT NOW(),
    updated_at        TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ANALYTICS
-- ============================================================
CREATE TABLE video_analytics (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    video_id          UUID NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
    schedule_id       UUID REFERENCES schedules(id),
    platform          VARCHAR(30) NOT NULL,
    views             BIGINT DEFAULT 0,
    likes             BIGINT DEFAULT 0,
    comments          BIGINT DEFAULT 0,
    shares            BIGINT DEFAULT 0,
    saves             BIGINT DEFAULT 0,
    watch_time_sec    BIGINT DEFAULT 0,
    avg_watch_pct     DECIMAL(5,2),
    impressions       BIGINT DEFAULT 0,
    reach             BIGINT DEFAULT 0,
    snapshot_at       TIMESTAMPTZ DEFAULT NOW(),       -- point-in-time snapshot
    UNIQUE(schedule_id, snapshot_at)
);

-- ============================================================
-- SUBSCRIPTIONS & BILLING
-- ============================================================
CREATE TABLE subscription_plans (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name              VARCHAR(50) NOT NULL,            -- free | creator | pro | agency
    display_name      VARCHAR(100) NOT NULL,
    price_monthly     DECIMAL(10,2) NOT NULL,
    price_yearly      DECIMAL(10,2) NOT NULL,
    video_limit       INT,                             -- per month, NULL = unlimited
    ai_credits        INT,                             -- per month
    max_team_members  INT DEFAULT 1,
    storage_gb        INT DEFAULT 5,
    platforms_allowed INT DEFAULT 2,
    features          JSONB DEFAULT '{}',
    is_active         BOOLEAN DEFAULT TRUE,
    created_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE subscriptions (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id      UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    plan_id           UUID NOT NULL REFERENCES subscription_plans(id),
    stripe_subscription_id VARCHAR(255),
    status            VARCHAR(20) DEFAULT 'active',   -- active | past_due | cancelled | trialing
    billing_cycle     VARCHAR(10) DEFAULT 'monthly',  -- monthly | yearly
    current_period_start TIMESTAMPTZ,
    current_period_end   TIMESTAMPTZ,
    ai_credits_used   INT DEFAULT 0,
    videos_generated  INT DEFAULT 0,
    storage_used_mb   BIGINT DEFAULT 0,
    created_at        TIMESTAMPTZ DEFAULT NOW(),
    updated_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE payments (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    subscription_id   UUID NOT NULL REFERENCES subscriptions(id),
    stripe_payment_id VARCHAR(255),
    amount            DECIMAL(10,2) NOT NULL,
    currency          VARCHAR(3) DEFAULT 'USD',
    status            VARCHAR(20) DEFAULT 'succeeded', -- succeeded | failed | refunded | pending
    invoice_url       TEXT,
    paid_at           TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- APPROVAL WORKFLOWS
-- ============================================================
CREATE TABLE approval_requests (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    video_id          UUID NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
    requested_by      UUID NOT NULL REFERENCES users(id),
    assigned_to       UUID NOT NULL REFERENCES users(id),
    status            VARCHAR(20) DEFAULT 'pending',  -- pending | approved | rejected | revision_requested
    comment           TEXT,
    decided_at        TIMESTAMPTZ,
    created_at        TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- INDEXES
-- ============================================================
CREATE INDEX idx_workspace_members_ws ON workspace_members(workspace_id);
CREATE INDEX idx_projects_ws ON projects(workspace_id);
CREATE INDEX idx_videos_project ON videos(project_id);
CREATE INDEX idx_videos_status ON videos(status);
CREATE INDEX idx_schedules_time ON schedules(scheduled_at);
CREATE INDEX idx_schedules_status ON schedules(status);
CREATE INDEX idx_analytics_video ON video_analytics(video_id);
CREATE INDEX idx_subscriptions_ws ON subscriptions(workspace_id);
```

### Entity Relationship Diagram

```mermaid
erDiagram
    users ||--o{ workspace_members : "belongs to"
    users ||--o{ projects : "creates"
    users ||--o{ videos : "creates"
    workspaces ||--o{ workspace_members : "has"
    workspaces ||--o{ projects : "contains"
    workspaces ||--o{ media_assets : "stores"
    workspaces ||--o{ social_accounts : "connects"
    workspaces ||--|| subscriptions : "subscribes"
    projects ||--o{ scripts : "contains"
    projects ||--o{ videos : "contains"
    scripts ||--o| videos : "generates"
    videos ||--o{ schedules : "scheduled to"
    videos ||--o{ video_analytics : "tracked by"
    videos ||--o{ approval_requests : "reviewed in"
    social_accounts ||--o{ schedules : "publishes via"
    subscriptions ||--|| subscription_plans : "uses"
    subscriptions ||--o{ payments : "billed"
```

---

## 4. API Design (REST)

> Base URL: `https://api.taizo.video/v1`
> Auth: Bearer JWT token in `Authorization` header.

### 4.1 Authentication

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/auth/signup` | Register with email/password |
| `POST` | `/auth/login` | Login, returns JWT + refresh token |
| `POST` | `/auth/refresh` | Refresh access token |
| `POST` | `/auth/oauth/{provider}` | OAuth callback (google / apple / facebook) |
| `POST` | `/auth/forgot-password` | Send password reset email |
| `POST` | `/auth/reset-password` | Reset password with token |
| `DELETE` | `/auth/logout` | Revoke refresh token |

### 4.2 Workspaces

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/workspaces` | Create workspace |
| `GET` | `/workspaces` | List user's workspaces |
| `GET` | `/workspaces/:id` | Get workspace details |
| `PATCH` | `/workspaces/:id` | Update workspace settings |
| `POST` | `/workspaces/:id/members` | Invite member |
| `DELETE` | `/workspaces/:id/members/:userId` | Remove member |

### 4.3 Video Generation

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/videos/generate` | Generate video from prompt/script/URL |
| `POST` | `/videos/generate/bulk` | Bulk generate from CSV/array of prompts |
| `POST` | `/scripts` | Create or AI-generate script |
| `POST` | `/scripts/:id/voiceover` | Generate voiceover for script |
| `GET` | `/videos` | List videos (filter: status, project) |
| `GET` | `/videos/:id` | Get video details + render status |
| `PATCH` | `/videos/:id` | Update video metadata |
| `DELETE` | `/videos/:id` | Delete video |
| `GET` | `/videos/:id/download` | Download rendered video |
| `POST` | `/videos/:id/captions` | Re-generate captions |

**`POST /videos/generate` — Request Body:**
```json
{
  "project_id": "uuid",
  "source_type": "prompt | script | blog_url | tweet_url",
  "input": "Your text or URL here",
  "style_template": "tiktok_trending",
  "aspect_ratio": "9:16",
  "voice": "alloy",
  "language": "en",
  "generate_hook": true,
  "add_captions": true,
  "music_mood": "upbeat",
  "duration_target": 30
}
```

**Response:**
```json
{
  "video_id": "uuid",
  "status": "generating",
  "estimated_time_seconds": 120,
  "credits_used": 5
}
```

### 4.4 Scheduler

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/schedules` | Schedule a video for publishing |
| `GET` | `/schedules` | List scheduled posts (calendar view) |
| `PATCH` | `/schedules/:id` | Reschedule or update caption |
| `DELETE` | `/schedules/:id` | Cancel scheduled post |
| `POST` | `/schedules/:id/publish-now` | Publish immediately |
| `GET` | `/schedules/optimal-times` | Get AI-recommended posting times |

### 4.5 Analytics

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/analytics/overview` | Workspace-level summary |
| `GET` | `/analytics/videos/:id` | Per-video analytics |
| `GET` | `/analytics/platforms/:platform` | Platform-specific insights |
| `GET` | `/analytics/growth` | Growth trends + AI recommendations |
| `GET` | `/analytics/export` | Export analytics CSV/PDF |

### 4.6 Social Accounts

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/social-accounts/connect/:platform` | Initiate OAuth connect |
| `GET` | `/social-accounts` | List connected accounts |
| `DELETE` | `/social-accounts/:id` | Disconnect account |

### 4.7 Media Assets

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/media/upload` | Upload asset (presigned URL flow) |
| `GET` | `/media` | List workspace media |
| `DELETE` | `/media/:id` | Delete asset |

### 4.8 Approval Workflows

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/approvals` | Submit video for approval |
| `PATCH` | `/approvals/:id` | Approve / reject / request revision |
| `GET` | `/approvals` | List pending approvals |

### 4.9 Webhooks (Outbound)

| Event | Payload |
|---|---|
| `video.generated` | Video ID, status, URL |
| `video.published` | Schedule ID, platform, post URL |
| `video.failed` | Video ID, error details |
| `subscription.updated` | Plan change details |

---

## 5. AI Components & Architecture

### AI Pipeline Architecture

```mermaid
flowchart LR
    A["User Input<br/>(Prompt / Blog / Tweet)"] --> B["LLM Script Engine"]
    B --> C["Hook Generator"]
    B --> D["Hashtag Generator"]
    B --> E["TTS Engine"]
    E --> F["Video Compositor"]
    G["B-Roll Generator"] --> F
    H["Avatar Generator"] --> F
    I["Music AI"] --> F
    F --> J["Caption Generator"]
    J --> K["Final Render"]
    K --> L["CDN Upload"]
    L --> M["Scheduler / Publisher"]
```

### Component Breakdown

| Component | Model / Service | Purpose |
|---|---|---|
| **Script Generation LLM** | OpenAI GPT-4o / Claude 3.5 Sonnet | Generate scripts, hooks, hashtags from prompts. Fine-tuned on viral short-form content patterns. |
| **Text-to-Speech** | ElevenLabs API / Google Cloud TTS | Natural voiceovers. Voice cloning for custom brand voices. 29+ languages. |
| **AI Avatar / Talking Head** | HeyGen API / D-ID / Synthesia | Generate realistic talking-head videos. Custom avatar creation for brand personas. |
| **Video Generation** | Runway Gen-3 / Pika Labs / Sora API | AI-generated B-roll and scene footage from text descriptions. |
| **Stock B-Roll** | Pexels API / Pixabay API | Fallback for contextual stock footage when AI generation is unnecessary. |
| **Caption / Subtitle** | OpenAI Whisper (large-v3) | Speech-to-text for frame-accurate captions. Supports 100+ languages. |
| **Music Generation** | Suno AI / AIVA / Mubert | Mood-aware, royalty-free background music generation. |
| **Content Optimizer** | Fine-tuned GPT-4o | Analyze hooks, CTAs, pacing. A/B suggestions. Virality scoring. |
| **Trend Analysis** | Custom model + social APIs | Monitor trending sounds, topics, formats per platform in real-time. |

### AI Credit System

| Action | Credits |
|---|---|
| Script generation | 1 |
| Voiceover (per 60s) | 2 |
| AI avatar video (per 60s) | 5 |
| AI B-roll clip (per 10s) | 3 |
| Full video generation (prompt → video) | 5–10 |
| Caption generation | 1 |
| Music generation | 1 |

---

## 6. SaaS Pricing Model

| | **Free** | **Creator** | **Pro** | **Agency** |
|---|:---:|:---:|:---:|:---:|
| **Price** | $0/mo | $29/mo | $79/mo | $199/mo |
| **Annual Price** | $0 | $24/mo | $66/mo | $166/mo |
| **Videos / Month** | 5 | 30 | 100 | Unlimited |
| **AI Credits / Month** | 20 | 150 | 500 | 2,000 |
| **Team Members** | 1 | 1 | 5 | 25 |
| **Social Accounts** | 2 | 5 | 15 | 50 |
| **Storage** | 1 GB | 10 GB | 50 GB | 500 GB |
| **Platforms** | 2 | All | All | All |
| **AI Avatars** | ❌ | 3 presets | All presets + 1 custom | Unlimited custom |
| **Voice Cloning** | ❌ | ❌ | ✅ | ✅ |
| **Bulk Generation** | ❌ | ❌ | ✅ | ✅ |
| **Approval Workflows** | ❌ | ❌ | ❌ | ✅ |
| **Analytics** | Basic | Standard | Advanced | Advanced + Export |
| **Content Repurposing** | ❌ | ✅ | ✅ | ✅ |
| **API Access** | ❌ | ❌ | ✅ | ✅ |
| **Priority Support** | ❌ | Email | Priority | Dedicated CSM |
| **White Label** | ❌ | ❌ | ❌ | Add-on $99/mo |

> [!TIP]
> Offer a 14-day free trial on Creator and Pro plans with full feature access. No credit card required for Free tier.

---

## 7. Dashboard UI Design

### 7.1 Page Layout & Navigation

```
┌──────────────────────────────────────────────────────────────┐
│  🎬 Taizo VideoAI          [Search]    [🔔] [👤 Profile]    │
├──────────┬───────────────────────────────────────────────────┤
│          │                                                   │
│  📊 Home │   <<< MAIN CONTENT AREA >>>                      │
│          │                                                   │
│  🎥 Create│                                                  │
│          │                                                   │
│  📁 Projects│                                                │
│          │                                                   │
│  📅 Calendar│                                                │
│          │                                                   │
│  📈 Analytics│                                               │
│          │                                                   │
│  🗂️ Media │                                                  │
│          │                                                   │
│  👥 Team │                                                   │
│          │                                                   │
│  ⚙️ Settings│                                                │
│          │                                                   │
└──────────┴───────────────────────────────────────────────────┘
```

### 7.2 Page Descriptions

#### Home Dashboard
- **Quick Stats Cards**: Videos created this month, credits remaining, scheduled posts, top-performing video.
- **Recent Videos**: Grid of latest videos with status badges (generating, draft, published).
- **AI Insights Banner**: "Your Monday posts get 2.3x more engagement" — actionable nudge.
- **Quick Actions**: "Create Video", "Import Blog", "Schedule Post".

#### Create / AI Generation Panel
- **Input Area**: Large text input for prompt. Tabs for: Prompt | Script | Blog URL | Tweet URL.
- **Settings Sidebar**: Aspect ratio, voice, style template, music mood, duration, avatar toggle.
- **Preview Panel**: Real-time preview of generated script, storyboard thumbnails, estimated duration.
- **Generate Button**: With credit cost indicator.
- **History**: Previous generations for re-editing.

#### Video Editor
- **Timeline**: Multi-track timeline (video, audio, captions, music).
- **Scene Editor**: Click any scene to swap B-roll, edit text, change transitions.
- **Caption Editor**: Edit text, style, position, animation of each caption.
- **Right Panel**: Export settings, platform-specific previews (TikTok vs. YouTube Shorts frame).

#### Scheduler Calendar
- **Month / Week / Day** views.
- **Drag-and-drop** videos onto calendar slots.
- **Color-coded** by platform (TikTok = pink, Instagram = purple, YouTube = red, LinkedIn = blue).
- **AI Suggestions**: Highlighted optimal time slots with ⭐ indicators.
- **Hover preview**: Video thumbnail + caption.

#### Analytics Page
- **Top bar**: Date range picker, platform filter.
- **Summary Cards**: Total views, engagement rate, followers gained, top video.
- **Charts**: Views over time (line), engagement breakdown (bar), platform comparison (radar).
- **Video Table**: Sortable table of all published videos with per-video metrics.
- **AI Insights Panel**: AI-generated recommendations in a card deck format.

#### Team Management
- **Member List**: Avatar, name, role, last active, invite date.
- **Role Selector**: Dropdown to change roles.
- **Invite Modal**: Email invite with role assignment.
- **Activity Log**: Who generated, edited, approved, and published.

### 7.3 Design System Tokens

| Token | Value |
|---|---|
| Primary | `#6C5CE7` (Electric Violet) |
| Accent | `#00D2FF` (Cyan Glow) |
| Success | `#00B894` |
| Warning | `#FDCB6E` |
| Error | `#FF6B6B` |
| Background | `#0F0F1A` (Deep Space) |
| Surface | `#1A1A2E` |
| Text Primary | `#FFFFFF` |
| Text Secondary | `#A0A0B8` |
| Font | Inter, system-ui |
| Border Radius | 12px (cards), 8px (inputs), 24px (pills) |
| Shadows | `0 8px 32px rgba(108, 92, 231, 0.15)` |

---

## 8. SaaS Architecture

### High-Level System Diagram

```mermaid
graph TB
    subgraph Client["Frontend (Next.js 15)"]
        UI["React UI + Tailwind"]
        WS["WebSocket Client"]
    end

    subgraph API["API Layer"]
        GW["API Gateway (Kong / AWS ALB)"]
        AUTH["Auth Service (Node.js)"]
        CORE["Core API (FastAPI / Python)"]
        SCHED["Scheduler Service (Node.js)"]
    end

    subgraph AI["AI Pipeline"]
        Q["Message Queue (BullMQ / SQS)"]
        W1["GPU Worker: Script Gen"]
        W2["GPU Worker: TTS"]
        W3["GPU Worker: Video Render"]
        W4["GPU Worker: Captions"]
    end

    subgraph Data["Data Layer"]
        PG["PostgreSQL (Primary DB)"]
        RD["Redis (Cache + Sessions)"]
        S3["S3 / R2 (Object Storage)"]
        CDN["CloudFront / Cloudflare CDN"]
    end

    subgraph External["External Services"]
        STRIPE["Stripe (Billing)"]
        SOCIAL["Social APIs (TikTok, IG, YT, etc.)"]
        AI_API["AI APIs (OpenAI, ElevenLabs, Runway)"]
    end

    UI --> GW
    WS --> GW
    GW --> AUTH
    GW --> CORE
    GW --> SCHED
    CORE --> PG
    CORE --> RD
    CORE --> Q
    Q --> W1 --> S3
    Q --> W2 --> S3
    Q --> W3 --> S3
    Q --> W4 --> S3
    S3 --> CDN
    SCHED --> SOCIAL
    CORE --> STRIPE
    W1 --> AI_API
    W2 --> AI_API
    W3 --> AI_API
```

### Component Specifications

| Component | Technology | Details |
|---|---|---|
| **Frontend** | Next.js 15 + React 19 | App Router, Server Components, Tailwind CSS v4, Framer Motion |
| **Auth Service** | Node.js + Passport.js | JWT access/refresh tokens, OAuth2, RBAC middleware |
| **Core API** | Python FastAPI | Async, OpenAPI auto-docs, Pydantic validation |
| **Scheduler Service** | Node.js + BullMQ | Cron-based job processing, retry logic, social API integrations |
| **Message Queue** | Redis + BullMQ (or AWS SQS) | Job queues for AI pipeline stages |
| **GPU Workers** | Python + Docker + CUDA | Auto-scaling GPU instances for AI inference & video rendering |
| **Database** | PostgreSQL 16 (via Supabase or RDS) | Primary store, row-level security for multi-tenancy |
| **Cache** | Redis 7 | Session store, rate limiting, job queues, real-time pub/sub |
| **Object Storage** | AWS S3 / Cloudflare R2 | Videos, media assets, generated audio, thumbnails |
| **CDN** | CloudFront / Cloudflare | Global edge delivery for video playback |
| **Billing** | Stripe | Subscriptions, metered billing for AI credits, invoicing |
| **Monitoring** | Grafana + Prometheus + Sentry | Metrics, logs, error tracking, uptime alerts |
| **CI/CD** | GitHub Actions + Docker + AWS ECS (or GCP Cloud Run) | Auto deploy on merge to main |

### Scaling Strategy

| Tier | Infrastructure |
|---|---|
| **0–1K users** | Single server, managed DB (Supabase), Cloudflare R2, 1 GPU worker |
| **1K–10K users** | Multi-container (ECS/Cloud Run), RDS Multi-AZ, 3–5 GPU workers, Redis cluster |
| **10K–100K users** | Kubernetes (EKS/GKE), auto-scaling GPU pool, read replicas, CDN warm caching |
| **100K+ users** | Multi-region deployment, event-driven arch (EventBridge), dedicated GPU fleet, data warehouse (BigQuery) |

---

## 9. Automation Pipeline

### Full Flow: Prompt → Published Video

```mermaid
sequenceDiagram
    actor User
    participant API as Core API
    participant Queue as Job Queue
    participant LLM as Script Engine
    participant TTS as TTS Engine
    participant VidGen as Video Generator
    participant Caption as Caption Engine
    participant Render as Final Renderer
    participant S3 as Object Storage
    participant CDN as CDN
    participant Sched as Scheduler
    participant Social as Social Platform

    User->>API: POST /videos/generate { prompt, style, voice }
    API->>API: Validate, deduct credits
    API->>Queue: Enqueue job (pipeline_start)
    API-->>User: 202 Accepted { video_id, status: generating }

    Queue->>LLM: 1. Generate script + hook + hashtags
    LLM-->>Queue: Script JSON

    Queue->>TTS: 2. Generate voiceover from script
    TTS-->>Queue: Audio file URL

    par Parallel Generation
        Queue->>VidGen: 3a. Generate / select B-roll scenes
        VidGen-->>Queue: Scene clips
    and
        Queue->>VidGen: 3b. Generate avatar (if enabled)
        VidGen-->>Queue: Avatar clip
    end

    Queue->>Render: 4. Composite video (scenes + voice + music)
    Render-->>Queue: Raw video

    Queue->>Caption: 5. Generate frame-accurate captions
    Caption-->>Queue: SRT / styled captions

    Queue->>Render: 6. Burn captions, apply style template
    Render->>S3: Upload final video
    S3->>CDN: Distribute globally

    Queue->>API: Update video status → generated
    API-->>User: WebSocket: video.ready { video_url }

    User->>API: POST /schedules { video_id, platform, time }
    API->>Sched: Create scheduled job

    Note over Sched: Waits until scheduled_at
    Sched->>Social: Publish via platform API
    Social-->>Sched: Post ID + URL
    Sched->>API: Update schedule → published
    API-->>User: WebSocket: video.published { post_url }
```

### Pipeline Stage Details

| Stage | Duration | Infra | Retry Policy |
|---|---|---|---|
| Script Generation | 3–8s | CPU (API call) | 3 retries, 5s backoff |
| Voiceover | 5–15s | CPU (API call) | 3 retries, 10s backoff |
| B-Roll Generation | 15–60s | GPU | 2 retries, 30s backoff |
| Avatar Generation | 20–90s | GPU | 2 retries, 30s backoff |
| Video Compositing | 10–30s | GPU (FFmpeg + GPU) | 2 retries |
| Caption Generation | 5–10s | CPU (Whisper) | 3 retries |
| Final Render | 10–20s | GPU (FFmpeg) | 2 retries |
| **Total** | **~60–180s** | | |

---

## 10. Future Features (Roadmap)

### Phase 2 (Month 4–6)
- **AI Influencer Avatars** — Create persistent AI influencer personas with consistent look, voice, and personality across all videos.
- **Auto Viral Detection** — ML model trained on platform signals to predict virality score before publishing.
- **Trend Analysis AI** — Real-time monitoring of trending sounds, topics, and formats. Auto-suggest content ideas.

### Phase 3 (Month 7–12)
- **Auto Content Strategy** — AI builds a full month content calendar based on niche, goals, and competitor analysis.
- **A/B Testing** — Auto-generate 2–3 hook/style variants. Publish, measure, and learn which performs best.
- **Auto Reply Bot** — AI-generated replies to comments to boost engagement.
- **Multi-Language Dubbing** — One video → auto-dubbed in 10+ languages with lip sync.

### Phase 4 (Year 2)
- **Marketplace** — User-created templates, AI voices, and styles for sale.
- **Plugin Ecosystem** — Third-party integrations (Shopify product videos, blog-to-video WordPress plugin).
- **White Label** — Agencies resell the platform under their own brand.
- **Mobile App** — iOS/Android with on-the-go generation and scheduling.
- **Live Video AI** — AI-assisted live streaming with real-time captions and overlays.

---

## 11. Tech Stack Recommendation (2026)

| Layer | Technology | Rationale |
|---|---|---|
| **Frontend** | Next.js 15 (App Router) + React 19 | Server Components, streaming, edge rendering |
| **Styling** | Tailwind CSS v4 + Framer Motion | Rapid UI iteration, animation library |
| **State Management** | Zustand + TanStack Query | Lightweight, server-state syncing |
| **Backend API** | Python FastAPI | Async, type-safe, best AI ecosystem integration |
| **Scheduler Service** | Node.js + BullMQ | Robust job scheduling with Redis-backed queues |
| **Auth** | Clerk or Auth.js (NextAuth v5) | OAuth, MFA, org management, JWTs |
| **Database** | PostgreSQL 16 (Supabase / Neon) | Row-level security, JSONB, full-text search |
| **Cache / Queue** | Redis 7 (Upstash / ElastiCache) | Caching, pub/sub, rate limiting, BullMQ backend |
| **Object Storage** | Cloudflare R2 | S3-compatible, zero egress fees |
| **CDN** | Cloudflare | Global edge, video streaming optimization |
| **Video Processing** | FFmpeg + Remotion | Programmatic video composition, React-based rendering |
| **AI: LLM** | OpenAI GPT-4o / Claude 3.5 Sonnet | Script, hook, hashtag, content optimization |
| **AI: TTS** | ElevenLabs | Natural multi-language voice + cloning |
| **AI: Video Gen** | Runway Gen-3 / Sora API | AI B-roll and scene generation |
| **AI: Avatars** | HeyGen / D-ID | Talking-head video generation |
| **AI: Captions** | OpenAI Whisper (large-v3) | Multi-language speech-to-text |
| **AI: Music** | Suno AI / Mubert | Royalty-free AI-composed music |
| **Payments** | Stripe | Subscriptions, metered billing, invoicing |
| **Email** | Resend | Transactional emails |
| **Monitoring** | Sentry + Grafana Cloud | Error tracking, metrics, alerting |
| **CI/CD** | GitHub Actions | Automated testing, build, deploy |
| **Deployment** | Vercel (frontend) + AWS ECS / Fly.io (backend) | Edge frontend, containerized backend |
| **GPU Compute** | Modal.com / RunPod / AWS EC2 G5 | On-demand GPU for AI inference and rendering |
| **IaC** | Pulumi (TypeScript) | Infrastructure as code |

---

## Summary

This blueprint defines a **production-grade SaaS platform** that combines:

- 🎬 **OpusClip's** AI video intelligence
- ✂️ **CapCut's** rich editing & template engine
- 📅 **Hootsuite's** multi-platform scheduling & analytics

The architecture is **API-first**, **AI-native**, and **horizontally scalable** — designed to serve solo creators at the Free tier and enterprise agencies generating thousands of videos per month.

> [!IMPORTANT]
> **Recommended Build Order:**
> 1. Auth + workspace + basic CRUD (2 weeks)
> 2. AI pipeline: script → voiceover → video (3 weeks)
> 3. Video editor UI (2 weeks)
> 4. Scheduler + social publishing (2 weeks)
> 5. Analytics + dashboard (1 week)
> 6. Billing + pricing tiers (1 week)
> 7. Team & approval workflows (1 week)
> 8. Polish, testing, launch prep (2 weeks)
>
> **Estimated MVP timeline: 12–14 weeks** with a 3-person engineering team.
