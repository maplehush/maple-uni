<template>
  <DemoPage
    :title="meta.name"
    :subtitle="meta.title"
    :header-title="`${meta.name} ${meta.title}`"
    :header-tag="meta.tag"
    :header-desc="meta.desc"
    :white-canvas="true"
  >
    <!-- Form -->
    <template v-if="id === 'form'">
      <m-form ref="formRef" :model="formModel" :rules="formRules">
        <DemoBlock title="基础输入与异步校验" index="01">
          <m-form-item label="姓名" name="name"
            ><m-input v-model="formModel.name" placeholder="请输入姓名" :clearable="true"
          /></m-form-item>
          <m-form-item label="验证码" name="code"><m-code-input v-model="formModel.code" :length="4" /></m-form-item>
          <m-form-item label="备注说明" name="remark"
            ><m-textarea v-model="formModel.remark" :maxlength="120" :indicator="true"
          /></m-form-item>
          <text class="demo-tip">姓名填「已存在」可体验本地异步校验；提交统一校验 01–03 组。</text>
          <view class="form-actions"
            ><m-button color="primary" @click="submitForm">提交校验</m-button
            ><m-button color="primary" variant="outlined" @click="resetPracticeForm">重置</m-button></view
          >
        </DemoBlock>
        <DemoBlock title="开关与点选控件" index="02">
          <m-form-item label="接收通知" name="notify"><m-switch v-model="formModel.notify" /></m-form-item>
          <m-form-item label="性别" name="gender"
            ><m-radio-group v-model="formModel.gender" direction="horizontal"
              ><m-radio name="male" label="男" /><m-radio name="female" label="女" /></m-radio-group
          ></m-form-item>
          <m-form-item label="兴趣标签" name="interests"
            ><m-checkbox-group v-model="formModel.interests" direction="horizontal"
              ><m-checkbox name="design" label="设计" /><m-checkbox name="dev" label="开发" /><m-checkbox
                name="photo"
                label="摄影" /></m-checkbox-group
          ></m-form-item>
          <m-form-item label="购买数量" name="quantity"
            ><m-stepper v-model="formModel.quantity" :min="1" :max="10"
          /></m-form-item>
          <m-form-item label="服务评分" name="rating"><m-rate v-model="formModel.rating" /></m-form-item>
          <m-form-item label="预算比例" name="budget"
            ><m-slider v-model="formModel.budget" :show-value="true"
          /></m-form-item>
        </DemoBlock>
        <DemoBlock title="弹层选择与上传" index="03">
          <m-form-item label="所在城市" name="city"
            ><m-cell
              title="选择城市"
              :value="practiceCityLabel || '请选择'"
              :is-link="true"
              @click="practicePickerShow = true"
          /></m-form-item>
          <m-form-item label="出生日期" name="birthday"
            ><m-cell
              title="选择日期"
              :value="formModel.birthday || '请选择'"
              :is-link="true"
              @click="practiceDateShow = true"
          /></m-form-item>
          <m-form-item label="收货地址" name="address"
            ><m-cell
              title="选择省市区"
              :value="practiceAddressLabel || '请选择'"
              :is-link="true"
              @click="practiceAddressShow = true"
          /></m-form-item>
          <m-form-item label="附件凭证" name="files"><m-upload v-model="formModel.files" :max-count="3" /></m-form-item>
        </DemoBlock>
      </m-form>
      <DemoBlock title="布局方向与全局禁用" index="04">
        <m-segmented v-model="demoLayout" :options="layoutOptions" />
        <view class="demo-row"><text>全局禁用</text><m-switch v-model="demoDisabled" /></view>
        <m-form
          ref="layoutFormRef"
          :model="layoutModel"
          :rules="layoutRules"
          :layout="demoLayout"
          :disabled="demoDisabled"
        >
          <m-form-item label="姓名" name="name"
            ><m-input v-model="layoutModel.name" placeholder="请输入姓名"
          /></m-form-item>
          <m-form-item label="验证码" name="code"><m-code-input v-model="layoutModel.code" :length="4" /></m-form-item>
        </m-form>
        <view class="form-actions"
          ><m-button color="primary" variant="light" @click="validateLayoutForm">校验示例</m-button
          ><m-button color="primary" variant="outlined" @click="clearPracticeErrors">清除错误</m-button></view
        >
      </DemoBlock>
      <m-picker
        v-model:show="practicePickerShow"
        v-model="practicePickerValue"
        :columns="cityColumns"
        title="选择城市"
        @confirm="onPracticeCityConfirm"
      />
      <m-date-time-picker
        v-model:show="practiceDateShow"
        v-model="formModel.birthday"
        mode="date"
        title="出生日期"
        :min-year="1900"
      />
      <m-cascader
        v-model:show="practiceAddressShow"
        v-model="formModel.address"
        :options="regionOptions"
        title="收货地址"
      />
    </template>

    <!-- Input -->
    <template v-else-if="id === 'input'">
      <DemoBlock title="基础输入" index="01">
        <m-input v-model="inputVal" label="用户名" placeholder="请输入用户名" />
      </DemoBlock>

      <DemoBlock title="边框形态" index="02">
        <m-input v-model="inputVal" variant="outlined" placeholder="描边形态（outlined）" />
        <m-input v-model="inputVal" variant="filled" placeholder="浅底形态（filled）" />
        <m-input v-model="inputVal" variant="underlined" placeholder="底线形态（underlined）" />
        <m-input v-model="inputVal" variant="borderless" placeholder="无框形态（borderless）" />
      </DemoBlock>

      <DemoBlock title="验证码倒计时" index="03">
        <m-input
          v-model="smsCode"
          type="number"
          :maxlength="6"
          placeholder="请输入验证码"
          custom-style="border-radius: 24rpx;"
        >
          <template #suffix>
            <text :class="['demo-sms-btn', { 'is-disabled': countdownRunning }]" @tap.stop="sendCode">
              {{ countdownRunning ? `${countdownSeconds}s 后重试` : '获取验证码' }}
            </text>
          </template>
        </m-input>
      </DemoBlock>
      <DemoBlock title="一键清除" index="04">
        <m-input v-model="inputClearVal" label="昵称" placeholder="输入后右侧显示清除钮" :clearable="true" />
        <m-input default-value="Maple Uni" label="非受控" clearable clear-trigger="focus" />
      </DemoBlock>

      <DemoBlock title="密码显隐" index="05">
        <m-input v-model="pwdVal" label="密码" placeholder="请输入密码" :password="true" />
      </DemoBlock>

      <DemoBlock title="错误提示" index="06">
        <m-input v-model="errVal" label="邮箱" :required="true" error-message="请输入正确的邮箱格式" />
      </DemoBlock>

      <DemoBlock title="禁用状态" index="07">
        <m-input model-value="不可编辑内容" label="账号" :disabled="true" />
      </DemoBlock>
    </template>

    <!-- Textarea -->
    <template v-else-if="id === 'textarea'">
      <DemoBlock title="基础多行" index="01">
        <m-textarea v-model="remarkVal" placeholder="请输入多行内容..." />
      </DemoBlock>

      <DemoBlock title="字数统计" index="02">
        <m-textarea v-model="remarkCountVal" placeholder="最多输入 120 字" :maxlength="120" :indicator="true" />
      </DemoBlock>

      <DemoBlock title="自适应高度" index="03">
        <m-textarea v-model="remarkAutoVal" placeholder="输入回车自动增高" :auto-height="true" />
      </DemoBlock>

      <DemoBlock title="禁用状态" index="04">
        <m-textarea model-value="当前内容为禁用态，不可修改。" :disabled="true" />
      </DemoBlock>
    </template>

    <!-- Search -->
    <template v-else-if="id === 'search'">
      <DemoBlock title="基础搜索" index="01">
        <m-search v-model="searchVal" placeholder="请输入搜索关键词" />
      </DemoBlock>

      <DemoBlock title="搜索框形状" index="02">
        <m-search v-model="searchVal" shape="round" placeholder="胶囊形状（round）" />
        <m-search v-model="searchVal" shape="square" placeholder="圆角矩形（square）" />
      </DemoBlock>

      <DemoBlock title="右侧操作按钮" index="03">
        <m-search v-model="searchActionVal" placeholder="输入文字后滑出取消按钮" action="取消" clear-on-cancel />
        <m-search v-model="searchAlwaysVal" placeholder="右侧按钮常驻显示" action="搜索" action-trigger="always" />
      </DemoBlock>
    </template>

    <!-- Switch -->
    <template v-else-if="id === 'switch'">
      <DemoBlock title="基础开关" index="01">
        <view class="demo-row">
          <m-switch v-model="switchVal" />
          <text class="demo-tip">{{ switchVal ? '已开启' : '已关闭' }}</text>
        </view>
      </DemoBlock>

      <DemoBlock title="开关尺寸" index="02">
        <view class="demo-row">
          <m-switch v-model="sizeSmall" size="small" />
          <m-switch v-model="sizeMedium" size="medium" />
          <m-switch v-model="sizeLarge" size="large" />
        </view>
      </DemoBlock>

      <DemoBlock title="禁用状态" index="03">
        <view class="demo-row">
          <m-switch :model-value="false" :disabled="true" />
          <m-switch :model-value="true" :disabled="true" />
        </view>
      </DemoBlock>

      <DemoBlock title="加载状态" index="04">
        <view class="demo-row">
          <m-switch :model-value="false" :loading="true" />
          <m-switch :model-value="true" :loading="true" />
        </view>
      </DemoBlock>

      <DemoBlock title="自定义激活色" index="05">
        <view class="demo-row">
          <m-switch v-model="greenVal" active-color="#059669" />
          <m-switch v-model="orangeVal" active-color="#fa541c" />
        </view>
      </DemoBlock>
    </template>

    <!-- Checkbox -->
    <template v-else-if="id === 'checkbox'">
      <DemoBlock title="基础复选" index="01">
        <m-checkbox v-model="singleCheck" label="我已阅读并同意用户协议" />
      </DemoBlock>

      <DemoBlock title="勾选形状" index="02">
        <view class="demo-row">
          <m-checkbox v-model="cbShapeSquare" shape="square" label="方形" />
          <m-checkbox v-model="cbShapeRound" shape="round" label="圆形" />
        </view>
      </DemoBlock>

      <DemoBlock title="禁用状态" index="03">
        <view class="demo-row">
          <m-checkbox :model-value="false" :disabled="true" label="未选禁用" />
          <m-checkbox :model-value="true" :disabled="true" label="已选禁用" />
        </view>
      </DemoBlock>

      <DemoBlock title="复选框组与排列方向" index="04">
        <m-checkbox-group v-model="checkList" direction="horizontal">
          <m-checkbox name="wx" label="微信小程序" />
          <m-checkbox name="alipay" label="支付宝小程序" />
          <m-checkbox name="h5" label="H5" />
        </m-checkbox-group>
      </DemoBlock>
    </template>

    <!-- Radio -->
    <template v-else-if="id === 'radio'">
      <DemoBlock title="精致小圆点" index="01">
        <m-radio-group v-model="radioVal">
          <m-radio name="a" label="标准配送" />
          <m-radio name="b" label="次日达" />
        </m-radio-group>
      </DemoBlock>

      <DemoBlock title="对勾单选" index="02">
        <m-radio-group v-model="radioIconVal" direction="horizontal">
          <m-radio name="dot" label="标准配送" icon="check" />
          <m-radio name="check" label="次日达" icon="check" />
        </m-radio-group>
      </DemoBlock>

      <DemoBlock title="水平排列" index="03">
        <m-radio-group v-model="radioVal" direction="horizontal">
          <m-radio name="a" label="选项一" />
          <m-radio name="b" label="选项二" />
          <m-radio name="c" label="选项三" />
        </m-radio-group>
      </DemoBlock>

      <DemoBlock title="描边与实心按钮组" index="04">
        <m-radio-group v-model="radioButtonVal" option-type="button" button-style="outline">
          <m-radio name="day" label="按日" /><m-radio name="month" label="按月" /><m-radio name="year" label="按年" />
        </m-radio-group>
        <m-radio-group v-model="radioSolidVal" option-type="button" button-style="solid">
          <m-radio name="day" label="按日" /><m-radio name="month" label="按月" /><m-radio name="year" label="按年" />
        </m-radio-group>
      </DemoBlock>
      <DemoBlock title="禁用状态" index="05">
        <m-radio-group model-value="a" :disabled="true" direction="horizontal">
          <m-radio name="a" label="已选禁用" />
          <m-radio name="b" label="未选禁用" />
        </m-radio-group>
      </DemoBlock>
    </template>

    <!-- Stepper -->
    <template v-else-if="id === 'stepper'">
      <DemoBlock title="基础步进" index="01">
        <m-stepper v-model="stepVal" />
      </DemoBlock>

      <DemoBlock title="步长与最值（1 ~ 10，步长 2）" index="02">
        <m-stepper v-model="stepRangeVal" :min="1" :max="10" :step="2" />
      </DemoBlock>

      <DemoBlock title="禁用输入框" index="03">
        <m-stepper v-model="stepVal" :disable-input="true" />
      </DemoBlock>

      <DemoBlock title="禁用状态" index="04">
        <m-stepper :model-value="2" :disabled="true" />
      </DemoBlock>

      <!-- 05 视觉形态：三段连体 & 圆形按钮 -->
      <DemoBlock title="视觉形态" index="05">
        <view class="demo-col-gap">
          <view class="demo-inline">
            <text class="demo-sub-label">三段连体</text>
            <m-stepper v-model="joinedVal" variant="joined" />
          </view>
          <view class="demo-inline">
            <text class="demo-sub-label">圆形按钮</text>
            <m-stepper v-model="roundVal" variant="round" />
          </view>
        </view>
      </DemoBlock>

      <!-- 06 小数步长与精度 -->
      <DemoBlock title="小数步长（步长 0.5，保留 1 位小数）" index="06">
        <m-stepper v-model="decimalVal" :step="0.5" :decimal-length="1" :min="0" :max="10" />
      </DemoBlock>

      <!-- 07 尺寸规格 -->
      <DemoBlock title="尺寸规格" index="07">
        <view class="demo-row">
          <m-stepper v-model="smVal" size="small" />
          <m-stepper v-model="mdVal" size="medium" />
          <m-stepper v-model="lgVal" size="large" />
        </view>
      </DemoBlock>

      <!-- 08 自定义配色（购物车主色场景） -->
      <DemoBlock title="自定义配色" index="08">
        <view class="demo-row">
          <m-stepper
            v-model="themeVal"
            variant="round"
            custom-style="--m-stepper-plus-bg: var(--m-primary-color); --m-stepper-plus-color: #ffffff;"
          />
          <m-stepper
            v-model="orangeStepVal"
            variant="joined"
            custom-style="--m-stepper-border-color: #fa541c; --m-stepper-btn-color: #fa541c;"
          />
        </view>
      </DemoBlock>
    </template>

    <!-- Slider -->
    <template v-else-if="id === 'slider'">
      <DemoBlock title="基础滑块" index="01">
        <m-slider v-model="sliderVal" />
      </DemoBlock>

      <DemoBlock title="步长 10 与自定义色" index="02">
        <m-slider v-model="sliderStepVal" tooltip="always" :step="10" active-color="#059669" />
      </DemoBlock>

      <DemoBlock title="当前值与无箭头气泡" index="03">
        <m-slider v-model="sliderVal" tooltip="always" :tooltip-arrow="false" :show-value="true" />
      </DemoBlock>

      <DemoBlock title="禁用状态" index="04">
        <m-slider :model-value="40" :disabled="true" :show-value="true" />
      </DemoBlock>
    </template>

    <!-- Rate -->
    <template v-else-if="id === 'rate'">
      <DemoBlock title="基础评分" index="01">
        <m-rate v-model="rateVal" />
      </DemoBlock>

      <DemoBlock title="半星评分" index="02">
        <m-rate v-model="rateHalfVal" :allow-half="true" />
      </DemoBlock>

      <DemoBlock title="自定义尺寸与颜色" index="03">
        <m-rate v-model="rateVal" size="52rpx" active-color="#fa541c" />
      </DemoBlock>

      <DemoBlock title="只读状态" index="04">
        <m-rate :model-value="4" :readonly="true" />
      </DemoBlock>

      <DemoBlock title="禁用状态" index="05">
        <m-rate :model-value="3" :disabled="true" />
      </DemoBlock>
    </template>

    <!-- Picker -->
    <template v-else-if="id === 'picker'">
      <DemoBlock index="01" title="底部滚轮选择器">
        <m-cell title="选择城市" :value="cityLabel || '请选择'" :is-link="true" @click="pickerShow = true" />
      </DemoBlock>
      <m-picker
        v-model:show="pickerShow"
        v-model="pickerVal"
        title="选择城市"
        :columns="cityColumns"
        @confirm="onPickerConfirm"
      />
    </template>

    <template v-else-if="id === 'upload'">
      <DemoBlock index="01" title="选择、预览和删除图片">
        <m-upload
          v-model="uploadFiles"
          :max-count="6"
          :max-select-count="3"
          :max-size="5 * 1024 * 1024"
          @oversize="onUploadOversize"
        />
        <text class="demo-tip">每次最多选择 3 张，单张不超过 5MB</text>
      </DemoBlock>
      <DemoBlock index="02" title="上传中与失败状态">
        <m-upload v-model="uploadStateFiles" :max-count="3" :retryable="true" @retry="onUploadRetry" />
        <text class="demo-tip">失败图片可点击重试，也可点击右上角删除</text>
      </DemoBlock>
    </template>
    <template v-else-if="id === 'code-input'">
      <DemoBlock index="01" title="基础六位验证码"
        ><m-code-input v-model="codeValue" @complete="onCodeComplete"
      /></DemoBlock>
      <DemoBlock index="02" title="密码掩码"
        ><m-code-input v-model="maskedCode" :mask="true" variant="filled"
      /></DemoBlock>
      <DemoBlock index="03" title="下划线形态"><m-code-input v-model="underlineCode" variant="underline" /></DemoBlock>
      <DemoBlock index="04" title="安全键盘联动"
        ><m-code-input
          v-model="secureCode"
          :use-system-keyboard="false"
          :mask="true"
          @focus="secureKeyboardShow = true"
      /></DemoBlock>
      <m-keyboard
        v-model:show="secureKeyboardShow"
        :overlay="true"
        @input="onSecureInput"
        @delete="secureCode = secureCode.slice(0, -1)"
      />
    </template>
    <template v-else-if="id === 'keyboard'">
      <DemoBlock index="01" title="标准数字"
        ><m-button color="primary" @click="openKeyboard('number', false)">打开数字键盘</m-button></DemoBlock
      >
      <DemoBlock index="02" title="身份证 X"
        ><m-button color="primary" @click="openKeyboard('idcard', false)">打开身份证键盘</m-button></DemoBlock
      >
      <DemoBlock index="03" title="小数点"
        ><m-button color="primary" @click="openKeyboard('digit', false)">打开小数键盘</m-button></DemoBlock
      >
      <DemoBlock index="04" title="随机乱序"
        ><m-button color="primary" @click="openKeyboard('number', true)">打开乱序键盘</m-button></DemoBlock
      >
      <DemoBlock index="05" title="车牌号键盘">
        <m-cell title="车牌号" :value="plateValue || '请输入 7 / 8 位车牌'" :is-link="true" @click="plateShow = true" />
        <view class="demo-row"
          ><text class="demo-tip">新能源车牌（8 位）</text><m-switch v-model="newEnergyPlate"
        /></view>
      </DemoBlock>
      <m-keyboard
        v-model:show="plateShow"
        mode="plate"
        :value="plateValue"
        :overlay="true"
        @input="onPlateInput"
        @delete="plateValue = plateValue.slice(0, -1)"
      />
      <DemoBlock index="06" title="输入结果"><m-text :text="keyboardValue || '尚未输入'" /></DemoBlock>
      <m-keyboard
        v-model:show="keyboardShow"
        :mode="keyboardMode"
        :random="keyboardRandom"
        :overlay="true"
        @input="onKeyboardInput"
        @delete="keyboardValue = keyboardValue.slice(0, -1)"
      />
    </template>
    <template v-else-if="id === 'date-time-picker'">
      <DemoBlock
        v-for="(mode, sectionIndex) in dateTimeModes"
        :key="mode"
        :index="String(sectionIndex + 1).padStart(2, '0')"
        :title="mode"
      >
        <m-cell
          :title="mode"
          :value="dateValues[mode] || '请选择'"
          :is-link="true"
          @click="
            dateMode = mode;
            dateShow = true;
          "
        />
      </DemoBlock>
      <m-date-time-picker v-model:show="dateShow" v-model="dateValues[dateMode]" :mode="dateMode" />
    </template>
    <template v-else-if="id === 'cascader'">
      <DemoBlock index="01" title="风格切换">
        <view class="demo-row"><text class="demo-tip">垂直步骤风格</text><m-switch v-model="cascaderUseStep" /></view>
      </DemoBlock>
      <DemoBlock index="02" title="省市区选择"
        ><m-cell title="省市区" :value="cascaderTabLabel || '请选择'" :is-link="true" @click="cascaderTabShow = true"
      /></DemoBlock>
      <DemoBlock index="03" title="垂直步骤路径"
        ><m-cell title="省市区" :value="cascaderStepLabel || '请选择'" :is-link="true" @click="cascaderStepShow = true"
      /></DemoBlock>
      <m-cascader
        v-model:show="cascaderTabShow"
        v-model="cascaderTabValue"
        :options="regionOptions"
        :theme="cascaderUseStep ? 'step' : 'tab'"
        @finish="onCascaderTabFinish"
      />
      <m-cascader
        v-model:show="cascaderStepShow"
        v-model="cascaderStepValue"
        :options="regionOptions"
        theme="step"
        @finish="onCascaderStepFinish"
      />
    </template>
    <template v-else-if="id === 'calendar'">
      <DemoBlock title="弹窗单选" index="01">
        <m-cell-group :inset="true">
          <m-cell
            title="选择单个日期"
            :value="calSingleVal || '尚未选择'"
            :is-link="true"
            @click="calSingleShow = true"
          />
        </m-cell-group>
        <m-calendar v-model:show="calSingleShow" v-model="calSingleVal" />
      </DemoBlock>

      <DemoBlock title="弹窗区间选择" index="02">
        <m-button :block="true" @click="calRangeShow = true">
          {{ calRangeVal.length === 2 ? `${calRangeVal[0]} 至 ${calRangeVal[1]}` : '选择开始 / 结束日期' }}
        </m-button>
        <m-calendar v-model:show="calRangeShow" v-model="calRangeVal" type="range" title="选择日期区间" />
      </DemoBlock>

      <DemoBlock title="多选与自定义角标" index="03">
        <m-button :block="true" @click="calMultiShow = true">
          {{ calMultiVal.length > 0 ? `已选 ${calMultiVal.length} 个日期` : '选择多个日期（含价格与休息日）' }}
        </m-button>
        <m-calendar
          v-model:show="calMultiShow"
          v-model="calMultiVal"
          type="multiple"
          title="选择多个日期"
          :formatter="demoCalendarFormatter"
        />
      </DemoBlock>

      <DemoBlock title="页面内嵌平铺模式" index="04">
        <m-calendar v-model="calInlineVal" :poppable="false" :formatter="demoCalendarFormatter" />
        <text class="demo-sub-tip">已选：{{ calInlineVal || '尚未选择' }}</text>
      </DemoBlock>
    </template>

    <m-toast v-model:show="toast.show" :theme="toast.theme" :title="toast.title" />
  </DemoPage>
</template>

<script setup lang="ts">
import type { MFormLayout, MSegmentedOption } from 'maple-uni';
import type { MCalendarDay, MCascaderOption, MDateTimeMode, MKeyboardProps } from 'maple-uni';
import type { MUploadFile } from 'maple-uni';
import { onLoad } from '@dcloudio/uni-app';
import type { MCheckboxValue, MFormExpose, MFormRules, MPickerOption, MRadioValue, MToastTheme } from 'maple-uni';
import { computed, reactive, ref } from 'vue';
import { useCountdown } from 'maple-uni/utils';
import DemoBlock from '../../components/DemoBlock.vue';
import DemoPage from '../../components/DemoPage.vue';
import { findComponentMeta } from '../../registry';

const id = ref('form');
const meta = computed(() => findComponentMeta('form', id.value)!);

const formRef = ref<MFormExpose | null>(null);
const formModel = reactive({
  name: '',
  code: '',
  remark: '',
  notify: true,
  gender: '',
  interests: [] as MCheckboxValue[],
  quantity: 1,
  rating: 0,
  budget: 50,
  city: '',
  birthday: '',
  address: [] as Array<string | number>,
  files: [] as MUploadFile[],
});
const formRules: MFormRules = {
  name: [
    { required: true, message: '请输入姓名' },
    {
      validator: (value) =>
        new Promise((resolve) => setTimeout(() => resolve(value === '已存在' ? '该姓名已被占用' : true), 400)),
    },
  ],
  code: [
    { required: true, message: '请输入验证码' },
    { pattern: /^\d{4}$/, message: '请输入 4 位验证码' },
  ],
  gender: [{ required: true, message: '请选择性别' }],
  interests: [{ required: true, message: '请选择兴趣标签' }],
  rating: [{ validator: (value) => Number(value) > 0 || '请为服务评分' }],
  city: [{ required: true, message: '请选择所在城市' }],
  birthday: [{ required: true, message: '请选择出生日期' }],
  address: [{ required: true, message: '请选择收货地址' }],
};
const practicePickerShow = ref(false);
const practiceDateShow = ref(false);
const practiceAddressShow = ref(false);
const practicePickerValue = ref<Array<string | number>>([]);
const practiceCityLabel = computed(() => cityColumns.find((city) => city.value === formModel.city)?.label || '');
const practiceAddressLabel = computed(() => {
  let cursor = regionOptions;
  const labels: string[] = [];
  for (const value of formModel.address) {
    const option = cursor.find((item) => item.value === value);
    if (!option) break;
    labels.push(option.label);
    cursor = option.children || [];
  }
  return labels.join(' / ');
});
const demoLayout = ref<MFormLayout>('horizontal');
const layoutOptions: MSegmentedOption[] = [
  { label: '横向', value: 'horizontal' },
  { label: '纵向', value: 'vertical' },
];
const demoDisabled = ref(false);
const layoutFormRef = ref<MFormExpose | null>(null);
const layoutModel = reactive({ name: '', code: '' });
const layoutRules: MFormRules = {
  name: [{ required: true, message: '请输入姓名' }],
  code: [{ required: true, message: '请输入验证码' }],
};
function onPracticeCityConfirm(payload: { values: Array<string | number> }) {
  formModel.city = String(payload.values[0] ?? '');
}
function resetPracticeForm() {
  formRef.value?.resetFields();
  practicePickerValue.value = [];
  practicePickerShow.value = false;
  practiceDateShow.value = false;
  practiceAddressShow.value = false;
}
function clearPracticeErrors() {
  formRef.value?.clearValidate();
  layoutFormRef.value?.clearValidate();
}
async function validateLayoutForm() {
  await layoutFormRef.value?.validate();
}

const smsCode = ref('');
const { seconds: countdownSeconds, running: countdownRunning, start: startCountdown } = useCountdown(59);
function sendCode() {
  if (!startCountdown()) return;
  toast.theme = 'success';
  toast.title = '验证码已发送（演示）';
  toast.show = true;
}
const radioButtonVal = ref<MRadioValue>('month');
const radioSolidVal = ref<MRadioValue>('month');
const cascaderUseStep = ref(false);
const plateValue = ref('');
const plateShow = ref(false);
const newEnergyPlate = ref(false);
function onPlateInput(key: string) {
  if (plateValue.value.length < (newEnergyPlate.value ? 8 : 7)) plateValue.value += key;
}
const uploadStateFiles = ref<MUploadFile[]>([
  { url: '/static/logo.png', status: 'done' },
  { url: '/static/logo.png', status: 'uploading' },
  { url: '/static/logo.png', status: 'failed' },
]);
function onUploadRetry({ index }: { index: number; file: MUploadFile }) {
  uploadStateFiles.value = uploadStateFiles.value.map((file, i) => (i === index ? { ...file, status: 'done' } : file));
  toast.theme = 'success';
  toast.title = '重试成功（演示）';
  toast.show = true;
}
function onUploadOversize() {
  toast.theme = 'warning';
  toast.title = '图片超过 5MB，已过滤';
  toast.show = true;
}
const inputVal = ref('maple');
const pwdVal = ref('123456');
const errVal = ref('bad-email');
const remarkVal = ref('');
const searchVal = ref('');
const switchVal = ref(true);
const checkList = ref<MCheckboxValue[]>(['wx']);
const radioVal = ref<MRadioValue>('a');
const stepVal = ref(2);
const joinedVal = ref(1);
const roundVal = ref(1);
const decimalVal = ref(1);
const smVal = ref(1);
const mdVal = ref(1);
const lgVal = ref(1);
const themeVal = ref(1);
const orangeStepVal = ref(1);
const sliderVal = ref(60);
const rateVal = ref(4.5);

const pickerShow = ref(false);
const pickerVal = ref<Array<string | number>>([]);
const cityLabel = ref('');
const cityColumns: MPickerOption[] = [
  { label: '北京市', value: 'bj' },
  { label: '上海市', value: 'sh' },
  { label: '杭州市', value: 'hz' },
  { label: '深圳市', value: 'sz' },
];

const toast = reactive<{ show: boolean; theme: MToastTheme; title: string }>({
  show: false,
  theme: 'info',
  title: '',
});

onLoad((query) => {
  if (query?.id) id.value = String(query.id);
});

async function submitForm() {
  if (!formRef.value) return;
  const { valid } = await formRef.value.validate();
  toast.theme = valid ? 'success' : 'warning';
  toast.title = valid ? '校验通过' : '请修正标红项';
  toast.show = true;
}

function onPickerConfirm(payload: { options: MPickerOption[] }) {
  cityLabel.value = payload.options[0]?.label || '';
}
const uploadFiles = ref<MUploadFile[]>([]);

const codeValue = ref('');
const maskedCode = ref('');
const underlineCode = ref('');
const secureCode = ref('');
const secureKeyboardShow = ref(false);
const keyboardShow = ref(false);
const keyboardValue = ref('');
const keyboardMode = ref<NonNullable<MKeyboardProps['mode']>>('number');
const keyboardRandom = ref(false);
const dateTimeModes: MDateTimeMode[] = ['date', 'time', 'datetime', 'year-month'];
const dateMode = ref<MDateTimeMode>('date');
const dateShow = ref(false);
const dateValues = reactive<Record<MDateTimeMode, string>>({ date: '', time: '', datetime: '', 'year-month': '' });
const cascaderTabShow = ref(false);
const cascaderStepShow = ref(false);
const cascaderTabValue = ref<Array<string | number>>([]);
const cascaderStepValue = ref<Array<string | number>>([]);
const cascaderTabLabel = ref('');
const cascaderStepLabel = ref('');
const regionOptions: MCascaderOption[] = [
  {
    label: '浙江省',
    value: 'zj',
    children: [
      {
        label: '杭州市',
        value: 'hz',
        children: [
          { label: '西湖区', value: 'xh' },
          { label: '上城区', value: 'sc' },
        ],
      },
      { label: '宁波市', value: 'nb', children: [{ label: '海曙区', value: 'hs' }] },
    ],
  },
  {
    label: '江苏省',
    value: 'js',
    children: [{ label: '南京市', value: 'nj', children: [{ label: '鼓楼区', value: 'gl' }] }],
  },
];
const calSingleShow = ref(false);
const calSingleVal = ref('');

const calRangeShow = ref(false);
const calRangeVal = ref<string[]>([]);

const calMultiShow = ref(false);
const calMultiVal = ref<string[]>([]);

const calInlineVal = ref('2024-02-29');

function demoCalendarFormatter(day: MCalendarDay): MCalendarDay {
  if (day.dateStr.endsWith('-10')) {
    return { ...day, bottomInfo: '休', disabled: true };
  }
  if (day.dateStr.endsWith('-14')) {
    return { ...day, bottomInfo: '¥399' };
  }
  if (day.dateStr === '2024-02-29') {
    return { ...day, bottomInfo: '闰日' };
  }
  return day;
}

function onCodeComplete(value: string) {
  toast.theme = 'success';
  toast.title = `已输入 ${value.length} 位验证码`;
  toast.show = true;
}

function onSecureInput(key: string) {
  if (secureCode.value.length >= 6) return;
  secureCode.value += key;
  if (secureCode.value.length === 6) {
    secureKeyboardShow.value = false;
    onCodeComplete(secureCode.value);
  }
}

function openKeyboard(mode: NonNullable<MKeyboardProps['mode']>, random: boolean) {
  keyboardValue.value = '';
  keyboardMode.value = mode;
  keyboardRandom.value = random;
  keyboardShow.value = true;
}

function onKeyboardInput(key: string) {
  keyboardValue.value += key;
}

function onCascaderTabFinish(payload: { options: MCascaderOption[] }) {
  cascaderTabLabel.value = payload.options.map((option) => option.label).join(' / ');
}

function onCascaderStepFinish(payload: { options: MCascaderOption[] }) {
  cascaderStepLabel.value = payload.options.map((option) => option.label).join(' / ');
}
const sizeSmall = ref(true);
const sizeMedium = ref(true);
const sizeLarge = ref(true);
const greenVal = ref(true);
const orangeVal = ref(true);
const inputClearVal = ref('Maple Uni');
const remarkCountVal = ref('');
const remarkAutoVal = ref('');
const searchActionVal = ref('');
const searchAlwaysVal = ref('');
const singleCheck = ref(true);
const cbShapeSquare = ref(true);
const cbShapeRound = ref(true);
const radioIconVal = ref<MRadioValue>('dot');
const stepRangeVal = ref(3);
const sliderStepVal = ref(50);
const rateHalfVal = ref(3.5);
</script>

<style lang="scss" scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20rpx;
}

.demo-col-gap {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.demo-inline {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.demo-sub-label {
  font-size: 26rpx;
  color: var(--m-text-color-secondary);
}

.demo-sms-btn {
  padding: 12rpx 0 12rpx 12rpx;
  color: var(--m-primary-color);
  white-space: nowrap;

  &.is-disabled {
    color: var(--m-text-color-disabled);
  }
}

.demo-tip {
  font-size: 26rpx;
  color: var(--m-text-color-secondary);
}

.form-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
}

:deep(.m-form) {
  gap: 36rpx;
}

.demo-sub-tip {
  font-size: 26rpx;
  color: var(--m-text-color-secondary);
}
</style>
