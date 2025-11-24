<template>
  <div>

    <Head title="KYC3 Identity Authentication" />
    <div class="maxWidth sides">
      <Step />
      <div class="formCtx">
        <div class="forms">
          <el-form>
            <div class="items">
              <div class="lb">Name</div>
              <div class="group">
                <div class="full">
                  <el-form-item>
                    <div class="field">
                      <input placeholder="First name" />
                    </div>
                  </el-form-item>
                </div>
                <div class="full">
                  <el-form-item>
                    <div class="field">
                      <input placeholder="Last name" />
                    </div>
                  </el-form-item>
                </div>
              </div>
            </div>
            <div class="items">
              <div class="lb">Phone</div>
              <el-form-item>
                <div class="field">
                  <input />
                </div>
              </el-form-item>
            </div>
            <div class="items">
              <div class="lb">Date Of Birth</div>
              <el-form-item>
                <div class="field">
                  <el-date-picker placeholder="YYYY-MM-DD" />
                </div>
              </el-form-item>
            </div>
            <div class="items">
              <div class="lb">Nationality</div>
              <el-form-item>
                <div class="field">
                  <input />
                </div>
              </el-form-item>
            </div>
          </el-form>
        </div>

        <div class="forms">
          <el-form>
            <div class="title">Address</div>
            <div class="items">
              <div class="lb">CountryCode</div>
              <el-form-item>
                <div class="field">
                  <input placeholder="First name" />
                </div>
              </el-form-item>
            </div>
            <div class="items">
              <div class="lb">City</div>
              <el-form-item>
                <div class="field">
                  <input />
                </div>
              </el-form-item>
            </div>
            <div class="items">
              <div class="lb">Line1</div>
              <el-form-item>
                <div class="field">
                  <input />
                </div>
              </el-form-item>
            </div>
            <div class="items">
              <div class="lb">Line2</div>
              <el-form-item>
                <div class="field">
                  <input />
                </div>
              </el-form-item>
            </div>
            <div class="items">
              <div class="lb">Identification Type</div>
              <el-form-item>
                <div class="field">
                  <input />
                </div>
              </el-form-item>
            </div>
            <div class="items">
              <div class="lb">Identification Number</div>
              <el-form-item>
                <div class="field">
                  <input />
                </div>
              </el-form-item>
            </div>
            <div class="items">
              <div class="lb"> Identification Expiry Date</div>
              <el-form-item>
                <div class="field">
                  <el-date-picker placeholder="YYYY-MM-DD" />
                </div>
              </el-form-item>
            </div>
          </el-form>
        </div>
      </div>
      <div class="submitBtn">
        <span>Next</span>
      </div>
    </div>
  </div>
</template>

<script>
import Head from './components/header.vue';
import Step from './components/step.vue';
export default {
  components: {
    Head,
    Step
  }
};
</script>

<style lang="less" scoped>
.formCtx {
  padding-bottom: 40px;
  overflow: hidden;
}

.forms {
  margin: 40px -22px 0 -22px;
  overflow: hidden;

  .items {
    width: 33.3%;
    box-sizing: border-box;
    padding: 0 22px;
    margin-bottom: 24px;
    float: left;
  }

  .lb {
    font-size: 14px;
    color: rgba(0, 0, 0, 0.45);
    margin-bottom: 8px;
  }

  .field {
    height: 40px;
    box-sizing: border-box;
    padding: 0 12px;
    border-radius: 20px;
    border: 1px solid rgba(0, 0, 0, 0.15);

    input {
      display: block;
      width: 100%;
      height: 100%;
      padding: 0;
      border: none;
      background: transparent;
    }
  }

  /deep/ .el-form-item {
    line-height: 1;
    margin-bottom: 0px;

    .el-date-editor.el-input {
      width: 100%;

      .el-input__inner {
        border: none;
        background: transparent;
        height: auto;
        line-height: inherit;
      }
    }

    .el-date-editor--date {
      .el-input__inner {
        padding-left: 0;
      }

      .el-input__prefix {
        left: auto;
        right: 0;
      }
    }
  }

  .group {
    display: flex;
    gap: 8px;

    .full {
      flex: 1;
    }
  }

  .title {
    font-size: 24px;
    font-weight: bold;
    color: rgba(0, 0, 0, 0.85);
    padding-left: 22px;
    margin-bottom: 24px;
  }
}

.submitBtn {
  text-align: right;

  span {
    display: inline-block;
    width: 109px;
    line-height: 40px;
    text-align: center;
    background: var(--background-primary-color);
    border-radius: 20px;
    font-size: 14px;
    color: #fff;
    cursor: pointer;
  }
}
</style>