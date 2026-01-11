// 引入api.js，确保在script.js之前加载
const script = document.createElement('script');
script.src = './api.js';
document.head.appendChild(script);

// DOM元素
let DOM = {};

// 知识点建议数据库
const KNOWLEDGE_POINTS = {
    '数学': {
        'grade1': ['10以内加减法', '20以内加减法', '认识图形', '认识钟表'],
        'grade2': ['乘法口诀', '除法', '混合运算', '长度单位', '角的认识'],
        'grade3': ['分数初步认识', '长方形正方形', '三位数加减法', '多位数乘一位数'],
        'grade4': ['四则运算', '运算定律', '小数的意义和性质', '三角形'],
        'grade5': ['小数乘法', '小数除法', '简易方程', '多边形的面积', '统计'],
        'grade6': ['分数乘法', '分数除法', '百分数', '圆', '圆柱与圆锥'],
        'grade7': ['有理数', '整式的加减', '一元一次方程', '几何图形初步'],
        'grade8': ['二元一次方程组', '不等式与不等式组', '一次函数', '三角形全等'],
        'grade9': ['一元二次方程', '二次函数', '旋转', '圆', '概率初步'],
        'grade10': ['集合', '函数', '指数函数', '对数函数', '三角函数'],
        'grade11': ['导数', '不等式', '数列', '立体几何', '圆锥曲线'],
        'grade12': ['复数', '统计案例', '算法初步', '计数原理', '坐标系与参数方程']
    },
    '语文': {
        'grade1': ['拼音', '汉字', '词语', '句子', '看图说话'],
        'grade2': ['词语辨析', '句子类型', '标点符号', '阅读理解', '写话'],
        'grade3': ['成语', '修辞手法', '段落理解', '作文', '古诗文'],
        'grade4': ['病句修改', '缩句扩句', '阅读分析', '写人作文', '古诗赏析'],
        'grade5': ['文学常识', '文言文', '议论文', '说明文', '话题作文'],
        'grade6': ['名著阅读', '文言文阅读', '散文写作', '议论文写作', '修辞运用'],
        'grade7': ['古诗词鉴赏', '文言文阅读', '现代文阅读', '记叙文写作', '语法'],
        'grade8': ['议论文阅读', '说明文阅读', '散文阅读', '话题作文', '古诗文默写'],
        'grade9': ['文学作品阅读', '议论文写作', '文言文翻译', '名著导读', '语言运用'],
        'grade10': ['小说阅读', '诗歌鉴赏', '文言文阅读', '议论文写作', '语言表达'],
        'grade11': ['散文阅读', '论述类文本阅读', '实用类文本阅读', '写作技巧', '文化常识'],
        'grade12': ['高考作文', '现代文阅读', '文言文阅读', '诗歌鉴赏', '语言文字运用']
    },
    '英语': {
        'grade1': ['字母', '简单词汇', '日常用语', '听力入门', '认读'],
        'grade2': ['词汇积累', '简单句子', '对话', '听力', '认读'],
        'grade3': ['单词拼写', '句子结构', '简单语法', '阅读', '写作'],
        'grade4': ['时态', '句型转换', '阅读理解', '短文写作', '听力'],
        'grade5': ['形容词副词', '一般现在时', '一般过去时', '阅读', '写作'],
        'grade6': ['现在进行时', '一般将来时', '阅读分析', '写作', '语法'],
        'grade7': ['名词', '代词', '冠词', '一般现在时', '现在进行时'],
        'grade8': ['时态语态', '从句', '词汇辨析', '阅读', '写作'],
        'grade9': ['定语从句', '宾语从句', '状语从句', '写作', '语法'],
        'grade10': ['名词性从句', '非谓语动词', '时态语态', '阅读', '写作'],
        'grade11': ['虚拟语气', '倒装', '强调句', '阅读', '写作'],
        'grade12': ['高考语法', '阅读技巧', '写作技巧', '听力', '口语']
    }
};

// 初始化应用
function initApp() {
    // 在DOM完全加载后获取元素
    initDOM();
    bindEvents();
    initFileUpload();
}

// 初始化DOM元素
function initDOM() {
    DOM = {
        // 表单元素
        inputSection: document.getElementById('input-section'),
        resultSection: document.getElementById('result-section'),
        userType: document.getElementById('user-type'),
        grade: document.getElementById('grade'),
        textbookVersion: document.getElementById('textbook-version'),
        subject: document.getElementById('subject'),
        className: document.getElementById('class-name'),
        studentCount: document.getElementById('student-count'),
        examType: document.getElementById('exam-type'),
        examDate: document.getElementById('exam-date'),
        paperUpload: document.getElementById('paper-upload'),
        mistakesContainer: document.getElementById('mistakes-container'),
        addMistakeBtn: document.getElementById('add-mistake'),
        submitBtn: document.getElementById('submit-btn'),
        backBtn: document.getElementById('back-btn'),
        
        // 可选信息切换按钮
        toggleOptionalBtn: document.getElementById('toggle-optional'),
        optionalInfo: document.querySelector('.optional-info'),
        advancedOptions: document.querySelector('.advanced-options'),
        
        // 表格相关元素
        questionsBody: document.getElementById('questions-body'),
        addQuestionBtn: document.getElementById('add-question'),
        studentsBody: document.getElementById('students-body'),
        addStudentBtn: document.getElementById('add-student'),
        importDataBtn: document.getElementById('import-data'),
        
        // 结果展示元素
        loading: document.getElementById('loading'),
        analysisResult: document.getElementById('analysis-result')
    };
    
    // 调试信息
    console.log('DOM initialized:', DOM);
}

// 更新知识点建议
function updateKnowledgeSuggestions() {
    const subject = DOM.subject.value;
    const grade = DOM.grade.value;
    
    // 获取当前科目和年级的知识点建议
    const suggestions = KNOWLEDGE_POINTS[subject]?.[grade] || [];
    
    if (suggestions.length > 0) {
        // 更新所有错题项中的知识点输入框
        const knowledgeInputs = document.querySelectorAll('.mistake-item [name="knowledgePoint"]');
        knowledgeInputs.forEach(input => {
            input.placeholder = `如：${suggestions.join('、')}`;
        });
    }
}

// 绑定事件监听器
function bindEvents() {
    // 添加错题
    DOM.addMistakeBtn.addEventListener('click', addMistakeItem);
    
    // 提交分析
    DOM.submitBtn.addEventListener('click', handleSubmit);
    
    // 返回重新输入
    DOM.backBtn.addEventListener('click', goBack);
    
    // 题目表格事件
    DOM.addQuestionBtn.addEventListener('click', addQuestionItem);
    
    // 学生表格事件
    DOM.addStudentBtn.addEventListener('click', addStudentItem);
    DOM.importDataBtn.addEventListener('change', handleDataImport);
    
    // 初始绑定删除按钮事件
    bindRemoveButtons();
    
    // 报告版本选择事件
    DOM.userType.addEventListener('change', function() {
        const customInputContainer = document.querySelector('.other-input');
        const customInput = document.getElementById('user-type-other');
        if (customInput && customInputContainer) {
            if (this.value === 'custom') {
                customInputContainer.classList.add('show');
                customInput.classList.add('required');
            } else {
                customInputContainer.classList.remove('show');
                customInput.classList.remove('required');
                hideFieldError(customInput);
            }
        }
    });
    
    // 初始触发一次，确保状态正确
    DOM.userType.dispatchEvent(new Event('change'));
    
    // 可选信息切换事件
    if (DOM.toggleOptionalBtn) {
        DOM.toggleOptionalBtn.addEventListener('click', function() {
            const optionalInfo = document.querySelector('.optional-info');
            const advancedOptions = document.querySelector('.advanced-options');
            
            if (optionalInfo && advancedOptions) {
                const isVisible = optionalInfo.style.display !== 'none';
                
                if (isVisible) {
                    optionalInfo.style.display = 'none';
                    advancedOptions.style.display = 'none';
                    this.textContent = '显示更多选项 ▼';
                } else {
                    optionalInfo.style.display = 'flex';
                    advancedOptions.style.display = 'block';
                    this.textContent = '隐藏更多选项 ▲';
                }
            }
        });
    }
    
    // 科目和年级变化时更新知识点建议
    DOM.subject.addEventListener('change', updateKnowledgeSuggestions);
    DOM.grade.addEventListener('change', updateKnowledgeSuggestions);
    
    // 初始触发一次，更新知识点建议
    updateKnowledgeSuggestions();
}

// 绑定删除按钮事件
function bindRemoveButtons() {
    // 绑定删除题目按钮
    document.querySelectorAll('.remove-question').forEach(btn => {
        btn.addEventListener('click', function() {
            const row = this.closest('.question-row');
            if (document.querySelectorAll('.question-row').length > 1) {
                row.remove();
            } else {
                showError('至少需要保留一道题目');
            }
        });
    });
    
    // 绑定删除学生按钮
    document.querySelectorAll('.remove-student').forEach(btn => {
        btn.addEventListener('click', function() {
            const row = this.closest('.student-row');
            if (document.querySelectorAll('.student-row').length > 1) {
                row.remove();
            } else {
                showError('至少需要保留一名学生');
            }
        });
    });
}

// 添加错题项
function addMistakeItem() {
    const mistakeItem = createMistakeItem();
    DOM.mistakesContainer.appendChild(mistakeItem);
}

// 添加题目项
function addQuestionItem() {
    const questionsBody = document.getElementById('questions-body');
    const newRow = document.createElement('tr');
    newRow.className = 'question-row';
    newRow.innerHTML = `
        <td><input type="text" class="form-control question-number" placeholder="如：1" required></td>
        <td><input type="number" class="form-control question-score" placeholder="如：5" min="1" required></td>
        <td>
            <select class="form-control question-type" required>
                <option value="">请选择题型</option>
                <option value="选择题">选择题</option>
                <option value="填空题">填空题</option>
                <option value="计算题">计算题</option>
                <option value="解答题">解答题</option>
                <option value="证明题">证明题</option>
                <option value="实验题">实验题</option>
                <option value="作文题">作文题</option>
                <option value="其他">其他</option>
            </select>
        </td>
        <td>
            <select class="form-control question-difficulty" required>
                <option value="">请选择难度</option>
                <option value="简单">简单</option>
                <option value="中等">中等</option>
                <option value="困难">困难</option>
                <option value="压轴题">压轴题</option>
            </select>
        </td>
        <td><input type="text" class="form-control question-knowledge" placeholder="如：一元一次方程" required></td>
        <td>
            <select class="form-control question-ability" required>
                <option value="">请选择能力维度</option>
                <option value="记忆">记忆</option>
                <option value="理解">理解</option>
                <option value="应用">应用</option>
                <option value="分析">分析</option>
                <option value="综合">综合</option>
                <option value="评价">评价</option>
            </select>
        </td>
        <td><button type="button" class="btn btn-danger btn-sm remove-question">删除</button></td>
    `;
    questionsBody.appendChild(newRow);
    bindRemoveButtons(); // 重新绑定删除按钮事件
}

// 添加学生项
function addStudentItem() {
    const studentsBody = document.getElementById('students-body');
    const newRow = document.createElement('tr');
    newRow.className = 'student-row';
    newRow.innerHTML = `
        <td><input type="text" class="form-control student-name" placeholder="如：张三" required></td>
        <td><input type="number" class="form-control student-total-score" placeholder="如：85" min="0" required></td>
        <td><textarea class="form-control student-answers" placeholder="如：1:对,2:错,3:3分" rows="1" required></textarea></td>
        <td><input type="text" class="form-control student-knowledge" placeholder="如：一元一次方程:80%,几何图形:60%" required></td>
        <td><button type="button" class="btn btn-danger btn-sm remove-student">删除</button></td>
    `;
    studentsBody.appendChild(newRow);
    bindRemoveButtons(); // 重新绑定删除按钮事件
}

// 处理数据导入
function handleDataImport(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const content = e.target.result;
        // 简单的CSV解析，实际项目中应该使用更健壮的解析库
        const rows = content.split('\n').filter(row => row.trim() !== '');
        
        // 跳过标题行
        const dataRows = rows.slice(1);
        
        // 清空现有学生数据（保留一行）
        const studentRows = document.querySelectorAll('.student-row');
        studentRows.forEach((row, index) => {
            if (index > 0) {
                row.remove();
            }
        });
        
        // 导入新数据
        dataRows.forEach(row => {
            const columns = row.split(',');
            if (columns.length >= 4) {
                addStudentItem();
                const lastRow = document.querySelector('.student-row:last-child');
                lastRow.querySelector('.student-name').value = columns[0].trim();
                lastRow.querySelector('.student-total-score').value = columns[1].trim();
                lastRow.querySelector('.student-answers').value = columns[2].trim();
                lastRow.querySelector('.student-knowledge').value = columns[3].trim();
            }
        });
        
        showSuccess('数据导入成功');
    };
    
    reader.onerror = function() {
        showError('数据导入失败，请检查文件格式');
    };
    
    reader.readAsText(file);
}





// 初始化文件上传功能
function initFileUpload() {
    const fileInput = document.getElementById('paper-upload');
    if (fileInput) {
        fileInput.addEventListener('change', handleFileUpload);
    }
}

// 处理文件上传
function handleFileUpload(e) {
    const files = e.target.files;
    const previewContainer = document.getElementById('upload-preview');
    
    if (!previewContainer) return;
    
    // 清空现有预览
    previewContainer.innerHTML = '';
    
    // 预览新上传的文件
    Array.from(files).forEach(file => {
        const previewItem = document.createElement('div');
        previewItem.className = 'upload-preview-item';
        
        if (file.type.startsWith('image/')) {
            // 图片预览
            const img = document.createElement('img');
            img.src = URL.createObjectURL(file);
            previewItem.appendChild(img);
        } else {
            // 文件类型图标
            previewItem.innerHTML = `<div style="display: flex; align-items: center; justify-content: center; height: 100%; font-size: 0.85rem; color: #666;">${file.name}</div>`;
        }
        
        // 添加删除按钮
        const removeBtn = document.createElement('button');
        removeBtn.className = 'remove-file';
        removeBtn.innerHTML = '&times;';
        removeBtn.addEventListener('click', () => {
            previewItem.remove();
            // 重置文件输入（简化处理）
            const fileInput = document.getElementById('paper-upload');
            if (fileInput) {
                fileInput.value = '';
            }
        });
        
        previewItem.appendChild(removeBtn);
        previewContainer.appendChild(previewItem);
    });
}

// 创建错题项HTML结构
function createMistakeItem() {
    const mistakeCount = DOM.mistakesContainer.children.length + 1;
    const div = document.createElement('div');
    div.className = 'mistake-item';
    div.innerHTML = `
        <div class="mistake-header">
            <h4>错题 ${mistakeCount}</h4>
            <button type="button" class="btn btn-danger btn-sm remove-mistake" onclick="removeMistakeItem(this)">删除</button>
        </div>
        
        <div class="form-row">
            <div class="form-group half">
                <label>科目 <span class="required">*</span>：</label>
                <input type="text" class="form-control required" placeholder="如：数学" name="subject">
                <div class="error-message">请输入科目</div>
            </div>
            <div class="form-group half">
                <label>题目类型 <span class="required">*</span>：</label>
                <input type="text" class="form-control required" name="questionType" placeholder="如：选择题、填空题、计算题">
                <div class="error-message">请输入题目类型</div>
            </div>
        </div>
        
        <div class="form-row">
            <div class="form-group full">
                <label>知识点 <span class="required">*</span>：</label>
                <input type="text" class="form-control required" placeholder="如：函数单调性" name="knowledgePoint">
                <div class="error-message">请输入知识点</div>
            </div>
        </div>
        
        <div class="form-row">
            <div class="form-group half">
                <label>错误原因 <span class="required">*</span>：</label>
                <select class="form-control required" name="errorReason">
                    <option value="">请选择错误原因</option>
                    <option value="概念不清">概念不清</option>
                    <option value="运算不熟">运算不熟</option>
                    <option value="审题偏差">审题偏差</option>
                    <option value="推理断裂">推理断裂</option>
                    <option value="表达不规范">表达不规范</option>
                    <option value="策略不当">策略不当</option>
                    <option value="时间管理">时间管理</option>
                    <option value="粗心大意">粗心大意</option>
                    <option value="其他">其他</option>
                </select>
                <div class="error-message">请选择错误原因</div>
            </div>
            <div class="form-group half">
                <label>难度级别：</label>
                <select class="form-control" name="difficulty">
                    <option value="">请选择难度级别</option>
                    <option value="简单">简单</option>
                    <option value="中等">中等</option>
                    <option value="困难">困难</option>
                    <option value="压轴题">压轴题</option>
                </select>
            </div>
        </div>
        
        <div class="form-row">
            <div class="form-group full">
                <label>备注（可选）：</label>
                <textarea class="form-control" name="remark" rows="2" placeholder="请输入备注信息"></textarea>
            </div>
        </div>
    `;
    return div;
}

// 删除错题项
function removeMistakeItem(button) {
    const mistakeItem = button.closest('.mistake-item');
    if (mistakeItem && DOM.mistakesContainer.children.length > 1) {
        mistakeItem.remove();
    }
}

// 辅助函数：显示错误
function showFieldError(field, message) {
    field.classList.add('error');
    const errorMsg = field.parentElement.querySelector('.error-message');
    if (errorMsg) {
        errorMsg.textContent = message;
        errorMsg.classList.add('show');
    }
}

// 辅助函数：隐藏错误
function hideFieldError(field) {
    field.classList.remove('error');
    const errorMsg = field.parentElement.querySelector('.error-message');
    if (errorMsg) {
        errorMsg.classList.remove('show');
    }
}

// 验证单个必填字段
function validateRequiredField(field, message) {
    let isValid = true;
    
    if (!field) return isValid;
    
    // 检查是否为空
    if (!field.value.trim()) {
        showFieldError(field, message);
        isValid = false;
    } else {
        hideFieldError(field);
    }
    
    return isValid;
}

// 收集表单数据
function collectFormData() {
    // 基础信息
    let userType = DOM.userType.value;
    let grade = DOM.grade.value;
    let textbookVersion = DOM.textbookVersion.value;
    let subject = DOM.subject.value;
    let className = DOM.className.value;
    let studentCount = DOM.studentCount.value;
    let examType = DOM.examType.value;
    let examDate = DOM.examDate?.value || '';
    
    // 自定义报告版本
    const customVersionInput = document.getElementById('user-type-other');
    let customVersion = '';
    if (userType === 'custom' && customVersionInput) {
        customVersion = customVersionInput.value.trim();
    }
    
    // 收集题目结构数据（可选）
    const questionRows = document.querySelectorAll('.question-row');
    const questions = [];
    
    questionRows.forEach((row, index) => {
        const number = row.querySelector('.question-number').value.trim();
        const score = row.querySelector('.question-score').value;
        const type = row.querySelector('.question-type').value;
        const difficulty = row.querySelector('.question-difficulty').value;
        const knowledge = row.querySelector('.question-knowledge').value.trim();
        const ability = row.querySelector('.question-ability').value;
        
        // 只收集完整的题目信息
        if (number && score && type && difficulty && knowledge && ability) {
            questions.push({
                number,
                score: parseInt(score),
                type,
                difficulty,
                knowledgePoint: knowledge,
                abilityDimension: ability
            });
        }
    });
    
    // 收集学生作答数据（可选）
    const studentRows = document.querySelectorAll('.student-row');
    const students = [];
    
    studentRows.forEach((row, index) => {
        const name = row.querySelector('.student-name').value.trim();
        const totalScore = row.querySelector('.student-total-score').value;
        const answers = row.querySelector('.student-answers').value.trim();
        const knowledge = row.querySelector('.student-knowledge').value.trim();
        
        // 只收集完整的学生信息
        if (name && totalScore && answers && knowledge) {
            // 解析知识点掌握情况
            const knowledgeMastery = {};
            const knowledgeParts = knowledge.split(',');
            knowledgeParts.forEach(part => {
                const [point, mastery] = part.split(':');
                if (point && mastery) {
                    knowledgeMastery[point.trim()] = parseFloat(mastery.trim().replace('%', ''));
                }
            });
            
            // 解析作答详情
            const answerDetails = {};
            const answerParts = answers.split(',');
            answerParts.forEach(part => {
                const [question, result] = part.split(':');
                if (question && result) {
                    answerDetails[question.trim()] = result.trim();
                }
            });
            
            students.push({
                name,
                totalScore: parseInt(totalScore),
                answers: answerDetails,
                knowledgeMastery
            });
        }
    });
    
    // 收集错题数据（核心数据）
    const mistakesItems = DOM.mistakesContainer.querySelectorAll('.mistake-item');
    const mistakes = [];
    
    mistakesItems.forEach((item, index) => {
        // 科目
        const subject = item.querySelector('[name="subject"]').value.trim();
        
        // 题目类型
        const questionType = item.querySelector('[name="questionType"]').value;
        
        // 知识点
        const knowledgePoint = item.querySelector('[name="knowledgePoint"]').value.trim();
        
        // 错误原因
        const errorReason = item.querySelector('[name="errorReason"]').value;
        
        // 其他字段
        const difficulty = item.querySelector('[name="difficulty"]')?.value || '';
        const remark = item.querySelector('[name="remark"]')?.value.trim() || '';
        
        // 只收集有内容的错题
        if (subject && knowledgePoint && questionType && errorReason) {
            mistakes.push({
                subject,
                questionType,
                knowledgePoint,
                errorReason,
                difficulty,
                remark
            });
        }
    });
    
    return {
        userType,
        customVersion,
        grade,
        className,
        studentCount,
        textbookVersion,
        subject,
        examInfo: {
            type: examType,
            date: examDate
        },
        questions,
        students,
        mistakes
    };
}

// 表单验证
function validateForm() {
    let isValid = true;
    
    // 重置所有错误
    const allRequiredFields = document.querySelectorAll('.required');
    allRequiredFields.forEach(field => {
        hideFieldError(field);
    });
    
    // 验证报告版本
    if (!validateRequiredField(DOM.userType, '请选择报告版本')) {
        isValid = false;
    } else if (DOM.userType.value === 'custom') {
        // 验证自定义报告版本输入
        const customVersionInput = document.getElementById('user-type-other');
        if (customVersionInput && !validateRequiredField(customVersionInput, '请输入自定义报告版本名称')) {
            isValid = false;
        }
    }
    
    // 验证年级
    if (!validateRequiredField(DOM.grade, '请选择年级')) {
        isValid = false;
    }
    
    // 验证主要科目
    if (!validateRequiredField(DOM.subject, '请选择主要科目')) {
        isValid = false;
    }
    
    // 收集错题数据并验证（核心必填项）
    const mistakesItems = DOM.mistakesContainer.querySelectorAll('.mistake-item');
    let validMistakesCount = 0;
    
    mistakesItems.forEach((item, index) => {
        let isMistakeValid = true;
        
        // 验证科目
        const subjectField = item.querySelector('[name="subject"]');
        if (!validateRequiredField(subjectField, '请输入科目')) {
            isMistakeValid = false;
            isValid = false;
        }
        
        // 验证题目类型
        const questionTypeField = item.querySelector('[name="questionType"]');
        if (!validateRequiredField(questionTypeField, '请输入题目类型')) {
            isMistakeValid = false;
            isValid = false;
        }
        
        // 验证知识点
        const knowledgePointField = item.querySelector('[name="knowledgePoint"]');
        if (!validateRequiredField(knowledgePointField, '请输入知识点')) {
            isMistakeValid = false;
            isValid = false;
        }
        
        // 验证错误原因
        const errorReasonField = item.querySelector('[name="errorReason"]');
        if (!validateRequiredField(errorReasonField, '请输入错误原因')) {
            isMistakeValid = false;
            isValid = false;
        }
        
        if (isMistakeValid) {
            validMistakesCount++;
        }
    });
    
    // 至少需要一道有效的错题信息
    if (validMistakesCount === 0) {
        showError('请至少填写一道有效的错题信息');
        isValid = false;
    }
    
    return isValid;
}

// Toast通知功能
function createToast(message, type = 'error') {
    // 创建toast元素
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    
    // 添加到页面
    document.body.appendChild(toast);
    
    // 显示toast
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    // 3秒后隐藏并移除
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

// 显示错误信息
function showError(message) {
    createToast(message, 'error');
}

// 显示成功信息
function showSuccess(message) {
    createToast(message, 'success');
}

// 显示信息提示
function showInfo(message) {
    createToast(message, 'info');
}

// 处理表单提交
async function handleSubmit() {
    // 先验证表单
    if (!validateForm()) {
        return;
    }
    
    // 收集数据
    const formData = collectFormData();
    
    try {
        // 显示加载状态
        showLoading(true);
        
        // 调用API进行分析
        const rawResult = await callAnalyzeAPI(
            formData.userType,
            formData.grade,
            formData.mistakes,
            formData.examInfo,
            formData.textbookVersion,
            formData.subject,
            formData.className,
            formData.studentCount,
            formData.questions,
            formData.students,
            formData.customVersion
        );
        const result = formatAnalysisResult(rawResult);
        
        // 展示结果
        displayResult(result);
        
        // 切换到结果页面
        switchSection('result');
    } catch (error) {
        console.error('分析失败:', error);
        showError('分析失败，请稍后重试。错误信息：' + error.message);
    } finally {
        // 隐藏加载状态
        showLoading(false);
    }
}

// 显示/隐藏加载状态
function showLoading(show) {
    DOM.loading.style.display = show ? 'block' : 'none';
}

// 切换页面章节
function switchSection(section) {
    if (section === 'result') {
        DOM.inputSection.classList.remove('active');
        DOM.resultSection.classList.add('active');
    } else {
        DOM.resultSection.classList.remove('active');
        DOM.inputSection.classList.add('active');
    }
}

// 返回重新输入
function goBack() {
    switchSection('input');
    // 清空结果
    DOM.analysisResult.innerHTML = '';
}

// 展示分析结果
function displayResult(result) {
    // 清空之前的结果
    DOM.analysisResult.innerHTML = '';
    
    // 创建结果HTML
    const resultHTML = `
        <div class="score-display">
            <div class="score-value">${result.overallScore}</div>
            <div class="score-label">知识点掌握综合评分</div>
        </div>
        
        <div class="result-card">
            <h3>报告基本信息</h3>
            <p><strong>报告版本：</strong>${getVersionLabel(result.reportVersion)}</p>
            <p><strong>年级：</strong>${result.grade}</p>
            <p><strong>教材版本：</strong>${result.textbookVersion || '未指定'}</p>
            <p><strong>主要科目：</strong>${result.subject || '未指定'}</p>
            <p><strong>错题总数：</strong>${result.totalMistakes} 道</p>
            <p><strong>生成时间：</strong>${result.generatedAt}</p>
        </div>
        
        <div class="report-section">
            <h3>科目分布</h3>
            <div class="progress-container">
                ${renderSubjectDistribution(result.subjectDistribution)}
            </div>
        </div>
        
        <div class="report-section">
            <h3>知识点掌握情况</h3>
            <div class="chart-container">
                <canvas id="knowledge-chart" width="400" height="300"></canvas>
            </div>
            <div style="margin-top: 20px;">
                <h4>薄弱知识点</h4>
                <div class="weakness-tags">
                    ${result.weaknesses.map(weakness => `<span class="tag">${weakness}</span>`).join('')}
                </div>
            </div>
        </div>
        
        <div class="report-section">
            <h3>错误类型分析</h3>
            <div class="chart-container">
                <canvas id="error-type-chart" width="400" height="300"></canvas>
            </div>
        </div>
        
        <div class="result-card">
            <h3>学习优势</h3>
            <ul>
                ${result.strengths.map(strength => `<li>${strength}</li>`).join('')}
            </ul>
        </div>
        
        <div class="result-card">
            <h3>改进计划</h3>
            <h4>短期计划（1-2周）</h4>
            <ul>
                ${result.improvementPlan.shortTerm.map(item => `<li>${item}</li>`).join('')}
            </ul>
            <h4>长期计划（1-2个月）</h4>
            <ul>
                ${result.improvementPlan.longTerm.map(item => `<li>${item}</li>`).join('')}
            </ul>
        </div>
        
        <div class="result-card">
            <h3>${result.versionSpecificAdvice.title}</h3>
            <p>${result.versionSpecificAdvice.content}</p>
            <ul>
                ${result.versionSpecificAdvice.keyPoints.map(point => `<li>${point}</li>`).join('')}
            </ul>
        </div>
        
        <!-- 专业分析报告 -->
        <div class="result-card detailed-analysis">
            <h3>专业分析报告</h3>
            <div class="markdown-content">
                ${parseMarkdown(result.professionalAnalysis || '<p>专业分析内容将在这里显示</p>')}
            </div>
        </div>
        
        <!-- 大白话解读 -->
        <div class="result-card plain-language">
            <h3>大白话解读</h3>
            <div class="markdown-content">
                ${parseMarkdown(result.plainLanguageAnalysis || '<p>大白话解读内容将在这里显示</p>')}
            </div>
        </div>
    `;
    
    DOM.analysisResult.innerHTML = resultHTML;
    
    // 绘制图表（简单实现）
    drawKnowledgeChart(result.knowledgeMastery.data);
    drawErrorTypeChart(result.errorTypeDistribution.data);
}

// 解析Markdown格式
function parseMarkdown(markdown) {
    // 修复##**这种格式问题
    markdown = markdown.replace(/##\*\*/g, '##');
    
    // 移除**加粗符号，只保留内容
    markdown = markdown.replace(/\*\*(.*?)\*\*/g, '$1');
    
    // 解析表格
    markdown = markdown.replace(/\|(.*)\|\n\|(.*)\|\n((?:\|(.*)\|\n)*)/g, function(match, headers, separators, rows) {
        // 解析表头
        const headerCells = headers.split('|').map(cell => cell.trim()).filter(cell => cell);
        
        // 解析行
        const rowMatches = rows.match(/\|(.*)\|/g);
        let tableRows = '';
        if (rowMatches) {
            rowMatches.forEach(rowMatch => {
                const rowCells = rowMatch.split('|').map(cell => cell.trim()).filter(cell => cell);
                tableRows += '<tr>';
                rowCells.forEach(cell => {
                    tableRows += `<td>${cell}</td>`;
                });
                tableRows += '</tr>';
            });
        }
        
        // 生成HTML表格
        let html = '<table class="analysis-table">';
        html += '<thead><tr>';
        headerCells.forEach(cell => {
            html += `<th>${cell}</th>`;
        });
        html += '</tr></thead>';
        html += '<tbody>';
        html += tableRows;
        html += '</tbody>';
        html += '</table>';
        
        return html;
    });
    
    // 解析标题
    markdown = markdown.replace(/#{6} (.*)/g, '<h6>$1</h6>');
    markdown = markdown.replace(/#{5} (.*)/g, '<h5>$1</h5>');
    markdown = markdown.replace(/#{4} (.*)/g, '<h4>$1</h4>');
    markdown = markdown.replace(/#{3} (.*)/g, '<h3>$1</h3>');
    markdown = markdown.replace(/#{2} (.*)/g, '<h2>$1</h2>');
    markdown = markdown.replace(/#{1} (.*)/g, '<h1>$1</h1>');
    
    // 解析列表
    markdown = markdown.replace(/\n- (.*)/g, '<ul><li>$1</li></ul>');
    markdown = markdown.replace(/<\/ul><ul>/g, '');
    
    // 解析段落
    markdown = markdown.replace(/\n(?!<ul>)(?!<li>)(?!<\/li>)(?!<\/ul>)(?!<h)(?!<table>)(?!<tr>)(?!<td>)(?!<\/td>)(?!<\/tr>)(?!<\/table>)(.*)/g, '<p>$1</p>');
    
    return markdown;
}

// 获取报告版本标签
function getVersionLabel(version) {
    const labels = {
        'parent': '家长版',
        'student': '学生版',
        'teacher': '老师版',
        'custom': '自定义版'
    };
    return labels[version] || version;
}

// 渲染科目分布
function renderSubjectDistribution(subjectStats) {
    if (!subjectStats || Object.keys(subjectStats).length === 0) {
        return '<p>暂无科目分布数据</p>';
    }
    
    const total = Object.values(subjectStats).reduce((sum, count) => sum + count, 0);
    
    return Object.entries(subjectStats)
        .map(([subject, count]) => {
            const percentage = Math.round((count / total) * 100);
            return `
                <div class="progress-item">
                    <div class="progress-label">
                        <span>${subject}</span>
                        <span>${count} 道 (${percentage}%)</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${percentage}%"></div>
                    </div>
                </div>
            `;
        })
        .join('');
}

// 绘制知识点掌握雷达图（简化实现）
function drawKnowledgeChart(data) {
    const canvas = document.getElementById('knowledge-chart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // 清空画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 简化实现：绘制文字列表
    ctx.fillStyle = '#333';
    ctx.font = '14px Arial';
    
    data.forEach((item, index) => {
        const y = 40 + index * 30;
        ctx.fillText(`${item.name}: ${item.value}分 (错误${item.count}次)`, 20, y);
        
        // 绘制简单的进度条
        ctx.fillStyle = '#e9ecef';
        ctx.fillRect(20, y + 5, 360, 8);
        ctx.fillStyle = '#667eea';
        ctx.fillRect(20, y + 5, (item.value / 100) * 360, 8);
    });
}

// 绘制错误类型饼图（简化实现）
function drawErrorTypeChart(data) {
    const canvas = document.getElementById('error-type-chart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // 清空画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 简化实现：绘制文字列表
    ctx.fillStyle = '#333';
    ctx.font = '14px Arial';
    
    const total = data.reduce((sum, item) => sum + item.value, 0);
    
    data.forEach((item, index) => {
        const percentage = Math.round((item.value / total) * 100);
        const y = 40 + index * 30;
        ctx.fillText(`${item.name}: ${item.value}次 (${percentage}%)`, 20, y);
    });
}

// 在全局作用域中暴露函数，以便内联调用
window.removeMistakeItem = removeMistakeItem;

// 启动应用
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded, initializing app...');
    initApp();
    
    // 测试函数：直接模拟选择"其他"选项
    setTimeout(function() {
        console.log('Running test: selecting "其他" option...');
        // 找到考试类型select元素
        const examTypeSelect = document.getElementById('exam-type');
        if (examTypeSelect) {
            // 设置值为"其他"
            examTypeSelect.value = '其他';
            // 触发change事件
            const event = new Event('change');
            examTypeSelect.dispatchEvent(event);
        }
    }, 1000);
});