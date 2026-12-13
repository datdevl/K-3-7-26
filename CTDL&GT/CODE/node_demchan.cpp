#include <iostream>
using namespace std;
// build 1 node
struct Node{
    int Data;
    Node *pNext;
};
//build cấu trúc danh sách lk đơn
struct singleList{
    Node *pHead;
};
// khởi tạo 1 danh sách
void initialize(singleList &L){
    L.pHead == NULL;
}
// xây dựng hàm tạo node
Node *createNode(int d){
    Node *p = new Node;
    p->Data = d;
    p->pNext = NULL;
    return p;    
}
// thêm node vào đầu danh sách
void insertFirst(singleList &L, int d){
    Node *p = createNode(d);
    if (L.pHead == NULL){
        L.pHead = p;
    }
    else{
        p->pNext = L.pHead;
        L.pHead = p;
    }
}
void printList(singleList L){
    Node *p = L.pHead;
    if (L.pHead == NULL){
        cout<<"Danh sach rong!";
    }
    else{
        while (p!=NULL){
            cout<<p ->Data<<"\t";
            p=p->pNext;
        }
    }
}
void insertLast(singleList &L, int d){ //chèn vào cuối
    Node *p = createNode(d);
    if (L.pHead == NULL){
        L.pHead = p;
    }
    else{
        Node *p1 = L.pHead;
        while (p1->pNext != NULL){
            p1 = p1->pNext;
        }
        p1->pNext = p;
    }
}
int sizeOfList(singleList L){
    int d=0;
    Node *p = L.pHead;
    while (p!= NULL){
        d++;
        p=p->pNext;
    }
    return d;
}
int demchan(singleList L){
    int c= 0;
    Node *p = L.pHead;
    while (p != NULL){
        if (p->Data % 2 == 0){
            c++;
        }
        p=p->pNext;
    }
    return c;
}
int main(){
    singleList L;
    initialize(L);
    insertFirst(L,2);
    insertFirst(L,3);
    insertFirst(L,4);
    insertFirst(L,5);
    insertFirst(L,6);
    insertFirst(L,7);
    insertLast(L,8); // chèn vào cuối
    printList(L);
    cout<<"\nso phan tu danh sach:"<<sizeOfList(L);
    cout<<"\nList chan:"<<demchan(L);
}    
