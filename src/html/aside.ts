export const container = `
<div class="doc-shell" id="container"></div>
`

export const aside =`
<aside class="doc-aside">
  <!-- 分组菜单：有子项的组使用 details 折叠 -->
  <div class="doc-aside-groups">
    <% it.navdata.forEach(function(rowitem){ %>
    <% if(rowitem.haschild){ %>
      <details class="doc-aside-group" open>
        <summary class="doc-aside-group-title">
          <span><%=rowitem.name%></span>
          <i class="vg-icon icon-down" aria-hidden="true"></i>
        </summary>
        <ul class="doc-aside-list">
          <% rowitem.item.forEach(function(itemchild){ %>
          <li>
            <a href="<%=itemchild.rout%>" class="doc-aside-link">
              <%=itemchild.title%>
            </a>
          </li>
          <% }) %>
        </ul>
      </details>
    <% }else{ %>
      <ul class="doc-aside-list doc-aside-list-sm" style="height:20px;line-height:20px;">
        <li>
          <a href="<%=rowitem.rout%>" class="doc-aside-link doc-aside-link-inline">
            <%=rowitem.title%>
          </a>
        </li>
      </ul>
    <% }}) %>
  </div>
</aside>

`
