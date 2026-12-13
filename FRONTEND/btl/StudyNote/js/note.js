/**
 * StudyNotes - Note Editor (Giống Word + Hỗ trợ vẽ)
 */
$(document).ready(function() {
    initLayout("notes");

    let notes = [];
    let currentNoteId = null;
    let isDrawing = false;

    // Canvas vars
    const canvas = document.getElementById('drawing-canvas');
    const ctx = canvas ? canvas.getContext('2d') : null;
    let drawing = false;
    let brushColor = '#000';
    let brushSize = 3;

    // Khởi tạo Summernote
    $('#summernote').summernote({
        placeholder: 'Bắt đầu gõ nội dung ghi chú ở đây...',
        tabsize: 2,
        height: $(window).height() - 300,
        toolbar: [
            ['style', ['style']],
            ['font', ['bold', 'underline', 'italic', 'clear', 'strikethrough', 'superscript', 'subscript']],
            ['fontname', ['fontname']],
            ['color', ['color']],
            ['para', ['ul', 'ol', 'paragraph']],
            ['table', ['table']],
            ['insert', ['link', 'picture', 'video']],
            ['view', ['fullscreen', 'codeview', 'help']]
        ],
        callbacks: {
            onInit: function() {
                loadNotes();
                resizeCanvas();
            }
        }
    });

    $(window).resize(function() {
        $('.note-editable').css('min-height', $(window).height() - 300);
        resizeCanvas();
    });

    function loadNotes() {
        const user = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
        const userId = user ? user.id : 'guest';
        const key = 'studynotes_user_notes_' + userId;

        try {
            notes = JSON.parse(localStorage.getItem(key)) || [];
        } catch(e) {
            notes = [];
        }

        renderNoteList();

        if (notes.length > 0) {
            openNote(notes[0].id);
        } else {
            createNewNote();
        }
    }

    function saveNotes() {
        const user = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
        const userId = user ? user.id : 'guest';
        const key = 'studynotes_user_notes_' + userId;
        localStorage.setItem(key, JSON.stringify(notes));
        renderNoteList();
    }

    function renderNoteList() {
        const listEl = $('#note-list');
        listEl.empty();

        if (notes.length === 0) {
            listEl.append(`
                <div class="text-center p-4 text-muted small mt-5">
                    <i class="fa-solid fa-note-sticky fa-2x mb-2 text-primary opacity-50"></i><br>
                    Chưa có ghi chú nào.<br>Tạo mới để bắt đầu.
                </div>
            `);
            return;
        }

        // Sort theo thời gian sửa mới nhất
        notes.sort(function(a, b) {
            return b.updatedAt - a.updatedAt;
        });

        notes.forEach(function(note) {
            // Loại bỏ tag HTML để tạo preview text
            let rawText = note.content.replace(/<[^>]*>?/gm, ' ');
            let preview = rawText.trim().substring(0, 40) || 'Không có nội dung...';

            const dateStr = new Date(note.updatedAt).toLocaleString('vi-VN');

            const itemHtml = `
                <div class="note-item ${note.id === currentNoteId ? 'active' : ''}" data-id="${note.id}">
                    <div class="note-title">${escapeHtml(note.title || 'Ghi chú không tên')}</div>
                    <div class="note-preview">${escapeHtml(preview)}</div>
                    <div class="note-date">${dateStr}</div>
                </div>
            `;
            listEl.append(itemHtml);
        });
    }

    function createNewNote() {
        saveCurrentNote(); // Lưu note hiện tại nếu có thay đổi

        const newNote = {
            id: 'note_' + Date.now(),
            title: '',
            content: '',
            canvasData: null,
            updatedAt: Date.now()
        };

        notes.unshift(newNote);
        openNote(newNote.id);
    }

    function openNote(id) {
        saveCurrentNote(); // Lưu note cũ trước khi mở cái mới

        const note = notes.find(function(n) { return n.id === id; });
        if (!note) return;

        currentNoteId = id;
        $('#current-note-title').val(note.title);
        $('#summernote').summernote('code', note.content);

        // Load lại hình vẽ
        if (ctx) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            if (note.canvasData) {
                const img = new Image();
                img.onload = function() {
                    ctx.drawImage(img, 0, 0);
                };
                img.src = note.canvasData;
            }
        }

        renderNoteList(); // Update CSS active
    }

    function saveCurrentNote() {
        if (!currentNoteId) return;
        const noteIndex = notes.findIndex(function(n) { return n.id === currentNoteId; });
        if (noteIndex === -1) return;

        notes[noteIndex].title = $('#current-note-title').val();
        notes[noteIndex].content = $('#summernote').summernote('code');
        notes[noteIndex].updatedAt = Date.now();

        // Save canvas
        if (canvas && (isDrawing || hasDrawnSomething())) {
            notes[noteIndex].canvasData = canvas.toDataURL('image/png');
        }

        saveNotes();
    }

    function deleteNote() {
        if (!currentNoteId) return;
        if (!confirm('Bạn có chắc chắn muốn xóa ghi chú này?')) return;

        notes = notes.filter(function(n) { return n.id !== currentNoteId; });
        currentNoteId = null;
        saveNotes();

        if (notes.length > 0) {
            openNote(notes[0].id);
        } else {
            createNewNote();
        }
    }

    // Sự kiện Giao diện
    $('#note-list').on('click', '.note-item', function() {
        openNote($(this).data('id'));
    });

    $('#btn-new-note').click(createNewNote);

    $('#btn-save-note').click(function() {
        saveCurrentNote();
        if(typeof showToast === 'function') {
            showToast('Đã lưu ghi chú thành công!', 'success');
        } else {
            alert('Đã lưu ghi chú thành công!');
        }
    });

    $('#btn-delete-note').click(deleteNote);

    // Auto save khi gõ tiêu đề
    $('#current-note-title').on('input', function() {
        const _this = this;
        const note = notes.find(function(n) { return n.id === currentNoteId; });
        if (note) note.title = $(_this).val();
        renderNoteList();
    });

    // ==========================================
    // LOGIC VẼ TAY (DRAWING MODE)
    // ==========================================

    function resizeCanvas() {
        if (!canvas) return;
        const editable = $('.note-editable')[0];
        if (editable) {
            canvas.width = editable.clientWidth;
            canvas.height = editable.clientHeight;
            canvas.style.width = editable.clientWidth + 'px';
            canvas.style.height = editable.clientHeight + 'px';

            // Định vị canvas đè lên đúng phần note-editable
            canvas.style.top = editable.offsetTop + 'px';
            canvas.style.left = editable.offsetLeft + 'px';
        }
    }

    function hasDrawnSomething() {
        if (!canvas) return false;
        const blank = document.createElement('canvas');
        blank.width = canvas.width;
        blank.height = canvas.height;
        return canvas.toDataURL() !== blank.toDataURL();
    }

    $('#btn-toggle-draw').click(function() {
        isDrawing = !isDrawing;
        $('#editor-wrapper').toggleClass('drawing-active', isDrawing);

        if (isDrawing) {
            $(this).removeClass('btn-outline-secondary').addClass('btn-primary');
            resizeCanvas();
        } else {
            $(this).addClass('btn-outline-secondary').removeClass('btn-primary');
        }
    });

    $('.color-btn').click(function() {
        $('.color-btn').removeClass('active');
        $(this).addClass('active');
        brushColor = $(this).data('color');
    });

    $('#custom-color').on('input', function() {
        $('.color-btn').removeClass('active');
        brushColor = $(this).val();
    });

    $('#brush-size').on('input', function() {
        brushSize = $(this).val();
    });

    $('#btn-clear-canvas').click(function() {
        if (confirm('Xóa toàn bộ nét vẽ hiện tại?')) {
            if(ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    });

    // Canvas Events
    function getMousePos(evt) {
        const rect = canvas.getBoundingClientRect();
        return {
            x: (evt.clientX - rect.left) * (canvas.width / rect.width),
            y: (evt.clientY - rect.top) * (canvas.height / rect.height)
        };
    }

    if (canvas) {
        $(canvas).mousedown(function(e) {
            if (!isDrawing) return;
            drawing = true;
            const pos = getMousePos(e);
            ctx.beginPath();
            ctx.moveTo(pos.x, pos.y);
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.strokeStyle = brushColor;
            ctx.lineWidth = brushSize;
        });

        $(canvas).mousemove(function(e) {
            if (!isDrawing || !drawing) return;
            const pos = getMousePos(e);
            ctx.lineTo(pos.x, pos.y);
            ctx.stroke();
        });

        $(canvas).mouseup(function() {
            drawing = false;
            ctx.closePath();
            // Auto-save on draw finish
            const note = notes.find(function(n) { return n.id === currentNoteId; });
            if (note) {
                note.canvasData = canvas.toDataURL('image/png');
            }
        });

        $(canvas).mouseleave(function() {
            drawing = false;
        });
    }
});