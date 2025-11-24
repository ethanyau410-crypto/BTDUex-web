<template>
  <div class="sectionSearch" :class="{ shadow: !noStyle }" :style="styles" v-show="visible">
    <div class="search">
      <i class="iconfont icon-search"></i>
      <input @input="onChange" maxlength="10" />
    </div>
    <ul>
      <li v-for="item in onfilter" :key="item[asKey.value]" @click="onCheck(item)">
        <div>
          <img :src="item[asKey.icon]" />
          {{ item[asKey.label] }}
        </div>
        <span>{{ item[asKey.desc] }}</span>
      </li>
    </ul>
  </div>
</template>

<script>
var timer = null;

export default {
  props: {
    list: {
      type: Array,
      default: []
    }, //sourceArray
    fielProps: {
      type: Object,
      default: {}
    }, //Array对象中的key别名，详情看asKey
    visible: {
      type: Boolean,
      default: false
    }, //显示，完全受控
    styles: {
      type: Object,
      default: []
    }, //自定义样式
    noStyle: {
      type: Boolean,
      default: false
    }, //不显示内部的shadow相关的样式
  },
  data() {
    return {
      asKey: {
        value: 'value',
        label: 'label',
        icon: 'icon',
        desc: 'desc'
      },
      searchValue: ''
    };
  },
  computed: {
    onfilter() {
      return this.list.filter(item => {
        const label = item[this.asKey.label];
        if (!label) return false;

        const value = this.searchValue.toLocaleLowerCase();
        return label.toLocaleLowerCase().search(value) >= 0;
      })
    }
  },
  watch: {
    visible(val) {
      if (val) {
        this.$nextTick(() => {
          setTimeout(() => {
            document.addEventListener('click', this.handleClickOutside);
          }, 0);
        });
      } else {
        document.removeEventListener('click', this.handleClickOutside);
      }
    }
  },
  created() {
    this.asKey = Object.assign(this.asKey, this.fielProps);
  },
  beforeDestroy() {
    document.removeEventListener('click', this.handleClickOutside);
  },
  methods: {
    onCheck(item) {
      this.$emit('change', item);
    },
    onChange(e) {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }

      timer = setTimeout(() => {
        const value = e.target.value.trim();
        this.searchValue = value;
      }, 200);
    },
    handleClickOutside(e) {
      // 判断点击的区域是否在当前组件内
      if (!this.$el.contains(e.target)) {
        // 点击在外部，通知父组件关闭
        this.$emit('update:visible', false);
      }
    }
  }
}
</script>

<style lang="less" scoped>
.sectionSearch {
  padding: 16px 5px 5px 5px;
  box-sizing: border-box;
  margin-top: 10px;
  &.shadow {
    background-color: var(--background-input);
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, .1);
    border-radius: 6px;
  }

  .search {
    display: flex;
    align-items: center;
    height: 40px;
    gap: 10px;
    padding: 0 10px;
    border-radius: 8px;   
    background: var(--background-tablecell-bg);
    border: 1px solid var(--border-tag-gray);
    margin: 0 10px 14px 10px;

    input {
      width: 100%;
      border: none;
      color: var(--text-primary-color);
      background: transparent;
    }

    i {
      color: var(--text-primary-color);
    }
  }

  ul {
    height: 200px;
    overflow-y: auto;
  }

  li {
    height: 42px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: var(--text-primary-color);
    padding: 0 10px;
    cursor: pointer;

    &:hover {
      color: var(--primary-text-color);
      background-color: var(--background-select-bg);
    }

    div {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 14px;
    }

    img {
      width: 22px;
      height: 22px;
    }

    span {
      font-size: 12px;
      color: #999;
    }
  }
}
</style>