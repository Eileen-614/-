class Modal {
    constructor() {
        this.overlay = null;
        this.container = null;
        this.title = null;
        this.message = null;
        this.icon = null;
        this.primaryBtn = null;
        this.secondaryBtn = null;
        this.closeBtn = null;
        this.callback = null;
        this.escKeyHandler = this.handleEscKey.bind(this);
        this.overlayClickHandler = this.handleOverlayClick.bind(this);
    }

    createModal() {
        if (document.getElementById('modal-overlay')) {
            document.getElementById('modal-overlay').remove();
        }

        const modalHTML = `
            <div id="modal-overlay" class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">
                <div class="modal-container">
                    <div class="modal-header">
                        <div class="modal-icon" id="modal-icon">
                            <i class="fas fa-info-circle"></i>
                        </div>
                        <div style="flex: 1;">
                            <h2 id="modal-title" class="modal-title">提示</h2>
                        </div>
                        <button id="modal-close" class="modal-close" aria-label="关闭弹窗">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="modal-body">
                        <p id="modal-message" class="modal-message"></p>
                    </div>
                    <div class="modal-footer">
                        <button id="modal-secondary-btn" class="modal-btn modal-btn-secondary" style="display: none;">
                            取消
                        </button>
                        <button id="modal-primary-btn" class="modal-btn modal-btn-primary">
                            确定
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);

        this.overlay = document.getElementById('modal-overlay');
        this.container = this.overlay.querySelector('.modal-container');
        this.title = document.getElementById('modal-title');
        this.message = document.getElementById('modal-message');
        this.icon = document.getElementById('modal-icon');
        this.primaryBtn = document.getElementById('modal-primary-btn');
        this.secondaryBtn = document.getElementById('modal-secondary-btn');
        this.closeBtn = document.getElementById('modal-close');

        this.attachEventListeners();
    }

    attachEventListeners() {
        this.primaryBtn.addEventListener('click', () => this.close(true));
        this.secondaryBtn.addEventListener('click', () => this.close(false));
        this.closeBtn.addEventListener('click', () => this.close(false));
    }

    handleEscKey(e) {
        if (e.key === 'Escape' && this.overlay.classList.contains('show')) {
            this.close(false);
        }
    }

    handleOverlayClick(e) {
        if (e.target === this.overlay) {
            this.close(false);
        }
    }

    show(options) {
        if (!this.overlay) {
            this.createModal();
        }

        const type = options.type || 'info';
        const iconMap = {
            success: 'fa-check-circle',
            error: 'fa-times-circle',
            warning: 'fa-exclamation-circle',
            info: 'fa-info-circle'
        };

        const titleMap = {
            success: '操作成功',
            error: '操作失败',
            warning: '提示',
            info: '提示'
        };

        this.icon.className = `modal-icon ${type}`;
        this.icon.innerHTML = `<i class="fas ${iconMap[type]}"></i>`;
        this.title.textContent = options.title || titleMap[type];
        this.message.textContent = options.message || '';

        if (options.primaryText) {
            this.primaryBtn.textContent = options.primaryText;
        } else {
            this.primaryBtn.textContent = type === 'success' ? '确定' : '确定';
        }

        if (options.showCancel || options.type === 'warning') {
            this.secondaryBtn.style.display = 'block';
            this.secondaryBtn.textContent = options.secondaryText || '取消';
        } else {
            this.secondaryBtn.style.display = 'none';
        }

        this.callback = options.callback || null;

        this.overlay.classList.add('show');
        document.body.style.overflow = 'hidden';

        setTimeout(() => {
            document.addEventListener('keydown', this.escKeyHandler);
            this.overlay.addEventListener('click', this.overlayClickHandler);
        }, 100);

        this.primaryBtn.focus();
    }

    close(confirmed) {
        this.overlay.classList.remove('show');
        document.body.style.overflow = '';

        document.removeEventListener('keydown', this.escKeyHandler);
        this.overlay.removeEventListener('click', this.overlayClickHandler);

        setTimeout(() => {
            if (this.callback && typeof this.callback === 'function') {
                this.callback(confirmed);
            }
        }, 350);
    }

    success(message, options = {}) {
        this.show({
            type: 'success',
            message: message,
            title: options.title || '操作成功',
            primaryText: options.primaryText || '确定',
            showCancel: options.showCancel || false,
            callback: options.callback
        });
    }

    error(message, options = {}) {
        this.show({
            type: 'error',
            message: message,
            title: options.title || '操作失败',
            primaryText: options.primaryText || '确定',
            showCancel: options.showCancel || false,
            callback: options.callback
        });
    }

    warning(message, options = {}) {
        this.show({
            type: 'warning',
            message: message,
            title: options.title || '提示',
            primaryText: options.primaryText || '确定',
            secondaryText: options.secondaryText || '取消',
            showCancel: true,
            callback: options.callback
        });
    }

    info(message, options = {}) {
        this.show({
            type: 'info',
            message: message,
            title: options.title || '提示',
            primaryText: options.primaryText || '确定',
            showCancel: options.showCancel || false,
            callback: options.callback
        });
    }
}

const modal = new Modal();

function showModal(type, message, options = {}) {
    modal.show({
        type: type,
        message: message,
        title: options.title,
        primaryText: options.primaryText,
        secondaryText: options.secondaryText,
        showCancel: options.showCancel,
        callback: options.callback
    });
}

function showSuccess(message, options = {}) {
    modal.success(message, options);
}

function showError(message, options = {}) {
    modal.error(message, options);
}

function showWarning(message, options = {}) {
    modal.warning(message, options);
}

function showInfo(message, options = {}) {
    modal.info(message, options);
}
