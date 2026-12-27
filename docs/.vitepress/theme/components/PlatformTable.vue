<template>
  <div class="platform-table">
    <table>
      <thead>
        <tr>
          <th>平台</th>
          <th>状态</th>
          <th>说明</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.platform">
          <td>{{ row.platform }}</td>
          <td>
            <span :class="['platform-badge', `platform-badge--${row.status}`]">
              {{ STATUS_LABEL[row.status] }}
            </span>
          </td>
          <td>{{ row.note }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
export interface PlatformRow {
  platform: string;
  status: 'verified' | 'limited' | 'unverified';
  note: string;
}

const STATUS_LABEL: Record<PlatformRow['status'], string> = {
  verified: '已验证',
  limited: '有限制',
  unverified: '未验证',
};

defineProps<{ rows: PlatformRow[] }>();
</script>

<style lang="scss" scoped>
.platform-badge {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;

  &--verified {
    background-color: rgb(16 185 129 / 14%);
    color: #059669;
  }

  &--limited {
    background-color: rgb(245 158 11 / 14%);
    color: #d97706;
  }

  &--unverified {
    background-color: var(--doc-bg-subtle);
    color: var(--doc-text-secondary);
  }
}
</style>
